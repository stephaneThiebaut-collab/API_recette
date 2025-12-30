const express = require('express');

const app = express();


app.use(express.json());

// const userRoutes = require('./route/users');

const userRoutes = require('./route/users');
app.use('/api/users', userRoutes);





module.exports = app;