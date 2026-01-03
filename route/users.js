const express = require('express');
const router = express.Router();
const usersController = require('./../controller/users');
const userSchema = require('./../middelware/model/user');
const validateUserSchemaConnexion = require('../middelware/model/userConnexion');

router.get('/', usersController.getUsers);
router.post('/inscription', userSchema, usersController.userInscription);
router.post('/login', validateUserSchemaConnexion, usersController.userLogin);


module.exports = router;