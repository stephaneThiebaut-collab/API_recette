const Joi = require("joi");

const UserSchemaConnexion = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().pattern(new RegExp('^[a-zA-Z0-9]{3,30}$')).required()
});


// Middleware de validation
const validateUserSchemaConnexion = (req, res, next) => {
    const { error } = UserSchemaConnexion.validate(req.body);
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        });
    }
    next();
};


module.exports = validateUserSchemaConnexion;