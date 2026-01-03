const { User } = require("../creationDB");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// Source - https://stackoverflow.com/a
// Posted by Félix Brunet, modified by community. See post 'Timeline' for change history
// Retrieved 2026-01-01, License - CC BY-SA 4.0




exports.getUsers = (req, res, next) => {
    User.findAll({ attributes: { exclude: ['password'] } })
        .then(users => res.status(200).json(users))
        .catch(error => res.status(500).json({ message: 'Error fetching users', error: error.message }));
};

exports.userInscription = (req, res, next) => {
    const user = User.build({
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        password: req.body.password
    });
    bcrypt.hash(user.password, 10, (err, hash) => {
        if (err) {
            return res.status(500).json({
                message: 'Error hashing password',
                error: err.message
            });
        }
        user.password = hash;
        user.save()
            .then(() => {
                res.status(201).json({ message: 'User created successfully!' });
            })
            .catch((error) => {
                res.status(500).json({ message: 'Error creating user', error: error.message });
            });
    });
}

exports.userLogin = async (req, res, next) => {
    try {
        const user = await User.findOne({ where: { email: req.body.email } });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        bcrypt.compare(req.body.password, user.password, (err, result) => {
            if (err) {
                return res.status(500).json({ message: 'Error checking password', error: err.message });
            }
            if (!result) {
                return res.status(401).json({ message: 'Invalid password' });
            }

            console.log(user.uuid);
            const token = jwt.sign({ data: { userId: user.uuid } }, 'secret', { expiresIn: 60 * 60 });
            return res.status(200).json({ message: 'You are connected', token: token });
        });
    } catch (error) {
        return res.status(500).json({ message: 'Error retrieving user', error: error.message });
    }
}