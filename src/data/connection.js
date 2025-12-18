const {MongoClient} = require('mongodb');

const uri = 'mongodb://localhost:27017';
const client = new MongoClient(uri);

let db;
async function connectDB() {
    try {
        await client.connect();
        db = client.db('recipe_manager');
        console.log('Połączono z bazą');
    } catch (error) {
        console.error('BŁąd połączenia: ', error);
    }
}

function getDB() {
    if (!db) throw new Error('Baza nie istnieje.');
    return db;
}

module.exports = {connectDB, getDB};
