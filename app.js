const express = require('express');

const app = express();


app.use(express.json());

// const userRoutes = require('./route/users');

const userRoutes = require('./route/users');
const recipeRoutes = require('./route/recipes');

app.use('/api/users', userRoutes);
app.use('/api/recipes', recipeRoutes);

module.exports = app;