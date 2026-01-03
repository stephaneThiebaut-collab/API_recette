const { func } = require("joi");
const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
    try {


            const authHeader = req.headers['authorization'];
            const token = authHeader && authHeader.split('Bearer ')[1];

            if (token == null) return res.status(401).send("No token provided");

            jwt.verify(token, 'secret', (err, user) => {
                if (err) return res.status(403).send("Invalid token");
                req.auth = user;
                next();
            });

    } catch (error) {
        res.status(401).json({
            message: 'Auth failed!'
        });
    }
};
