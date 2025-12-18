const recipeModel = require('../models/recipeModel');

async function getAll(req, res){
    try {
        const categoryFilter = req.query.category || 'all';
        let recipes;
        if (categoryFilter === 'all') {
            recipes = await recipeModel.getAllRecipes();
        } else {
            recipes = await recipeModel.filterRecipesByCategory(categoryFilter);
        }
        console.log('Pobrano przepisow:', recipes.length, 'Filtr:', categoryFilter);
        res.render('pages/index', {
            recipes: recipes || [], 
            selectedCategory: categoryFilter
        });
    } catch (err) {
        console.error('getAll error:', err);
        res.render('pages/index', {
            recipes: [], 
            selectedCategory: 'all'
        });
    }
}

function getAddForm(req, res){
    res.render('pages/new');
}

async function postAdd(req, res){
    const { name, ingredients, instructions, prepTime, category, difficulty } = req.body;
    
    if (!name || name.trim() === '') {
        return res.status(400).render('pages/new', { error: 'Nazwa przepisu jest wymagana' });
    }
    if (!ingredients || ingredients.trim() === '') {
        return res.status(400).render('pages/new', { error: 'Skladniki sa wymagane' });
    }
    const ingredientsLines = ingredients.trim().split('\n').filter(line => line.trim() !== '');
    if (ingredientsLines.length < 3) {
        return res.status(400).render('pages/new', { error: 'Minimum 3 skladniki sa wymagane' });
    }
    if (!instructions || instructions.trim() === '') {
        return res.status(400).render('pages/new', { error: 'Instrukcje sa wymagane' });
    }
    if (!prepTime || isNaN(prepTime) || prepTime <= 0) {
        return res.status(400).render('pages/new', { error: 'Czas przygotowania musi byc liczba wieksza od 0' });
    }
    if (!category) {
        return res.status(400).render('pages/new', { error: 'Kategoria jest wymagana' });
    }
    if (!difficulty) {
        return res.status(400).render('pages/new', { error: 'Poziom trudnosci jest wymagany' });
    }
    
    try {
        const id = await recipeModel.addRecipe(name, ingredients, instructions, prepTime, category, difficulty);
        console.log('Przepis dodany pomyslnie, ID:', id);
        res.redirect('/');
    } catch (err) {
        console.error('postAdd error:', err);
        res.status(500).render('pages/new', { error: 'Nie udalo sie dodac przepisu. Sprawdz serwer.' });
    }
}

async function getEditForm(req, res){
    const { id } = req.params;
    try {
        const recipe = await recipeModel.getRecipeById(id);
        if(!recipe) return res.status(404).send('Ni mo');
        res.render('pages/edit', {recipe});
    } catch (err) {
        console.error('getEditForm error:', err);
        res.status(500).send('Blad serwera');
    }
}

async function postEditForm(req, res){
    const { id } = req.params;
    const { name, ingredients, instructions, prepTime, category, difficulty } = req.body;
    
    if (!name || name.trim() === '') {
        const recipe = await recipeModel.getRecipeById(id);
        return res.status(400).render('pages/edit', { recipe, error: 'Nazwa przepisu jest wymagana' });
    }
    if (!ingredients || ingredients.trim() === '') {
        const recipe = await recipeModel.getRecipeById(id);
        return res.status(400).render('pages/edit', { recipe, error: 'Skladniki sa wymagane' });
    }
    const ingredientsLines = ingredients.trim().split('\n').filter(line => line.trim() !== '');
    if (ingredientsLines.length < 3) {
        const recipe = await recipeModel.getRecipeById(id);
        return res.status(400).render('pages/edit', { recipe, error: 'Minimum 3 skladniki sa wymagane' });
    }
    if (!prepTime || isNaN(prepTime) || prepTime <= 0) {
        const recipe = await recipeModel.getRecipeById(id);
        return res.status(400).render('pages/edit', { recipe, error: 'Czas przygotowania musi byc liczba wieksza od 0' });
    }
    
    try {
        await recipeModel.updateRecipe(id, name, ingredients, instructions, prepTime, category, difficulty);
        res.redirect('/');
    } catch (err) {
        console.error('postEditForm error:', err);
        res.status(500).send('Blad aktualizacji');
    }
}

async function postDelete(req, res){
    const { id } = req.params;
    try {
        await recipeModel.deleteRecipe(id);
        res.redirect('/');
    } catch (err) {
        console.error('postDelete error:', err);
        res.status(500).send('Blad usuwania');
    }
}

async function getRecipe(req, res){
    const { id } = req.params;
    try {
        const recipe = await recipeModel.getRecipeById(id);
        if(!recipe) return res.status(404).send('Ni mo');
        res.render('pages/recipe', {recipe});
    } catch (err) {
        console.error('getRecipe error:', err);
        res.status(500).send('Blad serwera');
    }
}

async function getRandomRecipe(req, res){
    try {
        const recipe = await recipeModel.getRandomRecipe();
        res.render('pages/random', {recipe});
    } catch (err) {
        console.error('getRandomRecipe error:', err);
        res.status(500).send('Blad serwera');
    }
}

module.exports = {
    getAll,
    getAddForm,
    postAdd,
    getEditForm,
    postEditForm,
    postDelete,
    getRecipe,
    getRandomRecipe
};
