const { Where } = require('sequelize/lib/utils');

const User = require('../creationDB').User;
const Recipe = require('../creationDB').recipe;

exports.createRecipes = (req, res, next) => {
    User.findOne({ where: { uuid: req.auth.data.userId } })
        .then(user => {
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            // Logic to create recipe goes here
            const recipe = Recipe.build({
                title: req.body.title,
                ingredients: req.body.ingredients,
                instructions: req.body.instructions,
                nbr_persons: req.body.nbr_persons,
                userId: req.auth.data.userId
            });
            return recipe.save() && res.status(201).json({ message: 'Recipe created successfully!' })  ;
        })
        .catch(error => res.status(500).json({ message: 'Error creating recipe', error: error.message }));
};

exports.getRecipes = (req, res, next) => {
    Recipe.findAll()
        .then(recipes => res.status(200).json(recipes))
        .catch(error => res.status(500).json({ message: 'Error fetching recipes', error: error.message }));
}

exports.getOneRecipe = (req, res, next) => {
    console.log(req.params.id)
    Recipe.findOne({where : { uuid_recipe: req.params.id }})
    .then((result) => {
        if (!result) {
            return res.status(402).json({message: "Error recipes not found!"});
        }
        return res.status(200).json(result)
    })
    .catch(error => { res.status(500).json({ message: 'Error fetching recipes', error: error.message }) })
}