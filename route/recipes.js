const express = require('express');
const router = express.Router();

const recipeController = require('./../controller/recipe');
const auth = require('../middelware/token');

// router.use(auth);
router.post('/create',auth, recipeController.createRecipes);
router.get("/", recipeController.getRecipes);
router.get("/:id", recipeController.getOneRecipe);

module.exports = router;
