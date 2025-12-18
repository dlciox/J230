const express = require('express');
const recipeControllers = require('../controllers/recipeControllers');

const router = express.Router();

router.get('/', recipeControllers.getAll);
router.get('/random', recipeControllers.getRandomRecipe);
router.get('/add', recipeControllers.getAddForm);
router.post('/add', recipeControllers.postAdd);
router.get('/edit/:id', recipeControllers.getEditForm);
router.post('/edit/:id', recipeControllers.postEditForm);
router.post('/delete/:id', recipeControllers.postDelete);
router.get('/delete/:id', recipeControllers.postDelete);
router.get('/recipes/:id', recipeControllers.getRecipe);

module.exports = router;
