const { User } = require("../creationDB");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


exports.getUsers = (req, res) => {
    // Sample data - in a real application, this data would come from a database
    //console.log(req.body);
}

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
    // Logic for user login will go here

    const user = await User.findOne({ where: { email: req.body.email } })
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            else {
                bcrypt.compare(req.body.password, user.password, function (err, result) {
                    if (!result) {
                        return res.status(401).json({ message: 'Invalid password' });
                    }
                    console.log(user.uuid);
                    const token =jwt.sign({
                        data: { userId: user.uuid }
                    }, 'secret', { expiresIn: 60 * 60 });
                    return res.status(200).json({ message: 'You are connected', token: token});
                });
            }
        })
        .catch(error => {
            return res.status(500).json({ message: 'Error retrieving user', error: error.message });
        });
        return user;

    //     bcrypt.compare(myPlaintextPassword, hash, function(err, result) {
    //     // result == true
    // });
}