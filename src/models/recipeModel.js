const { ObjectId } = require('mongodb');
const { getDB } = require('../data/connection');

async function getAllRecipes() {
    const db = getDB();
    return await db.collection('recipes').find({}).sort({ createdAt: -1 }).toArray();
}

async function filterRecipesByCategory(categoryFilter) {
    const db = getDB();
    const query = { category: categoryFilter };
    return await db.collection('recipes').find(query).sort({ createdAt: -1 }).toArray();
}

async function getRecipeById(id) {
    const db = getDB();
    return await db.collection('recipes').findOne({ _id: new ObjectId(id) });
}

async function addRecipe(name, ingredients, instructions, prepTime, category, difficulty){
    const db = getDB();
    const result = await db.collection('recipes').insertOne({ 
        name, 
        ingredients, 
        instructions, 
        prepTime, 
        category, 
        difficulty, 
        createdAt: new Date() 
    });
    return result.insertedId;
}

async function updateRecipe(id, name, ingredients, instructions, prepTime, category, difficulty){
    const db = getDB();
    const result = await db.collection('recipes').updateOne(
        {_id: new ObjectId(id)}, 
        { $set: {name, ingredients, instructions, prepTime, category, difficulty}}
    );
    return result.modifiedCount;
}

async function deleteRecipe(id){
    const db = getDB();
    const result = await db.collection('recipes').deleteOne({_id: new ObjectId(id)});
    return result.deletedCount;
}

async function getRandomRecipe(){
    const db = getDB();
    const recipes = await db.collection('recipes').find({}).toArray();
    if (recipes.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * recipes.length);
    return recipes[randomIndex];
}

module.exports = { 
    getAllRecipes, 
    filterRecipesByCategory, 
    getRecipeById, 
    addRecipe, 
    updateRecipe, 
    deleteRecipe,
    getRandomRecipe
};
