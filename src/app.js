const express = require('express');
const path = require('path');
const recipeRouter = require('./routes/recipeRouter');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));
app.use('/', recipeRouter);

module.exports = app;
