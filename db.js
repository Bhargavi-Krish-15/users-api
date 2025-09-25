// created a new cluster in mongodb atlas and connected it to the project
// created a new db named testdb and a collection named users and added 3 documents in it
// made a note of the connection string and added it to the .env file as MONGODB_URI

const { MongoClient } = require('mongodb');

const uri = process.env.MONGODB_URI;
// here mongo client is used to connect to the mongodb database and teh unified topology is set to true for using the new server discovery and monitoring engine
const client = new MongoClient(uri, { useUnifiedTopology: true });

let db;

// we use async await to connect to the database because it returns a promise so that we can wait for the connection to be established before proceeding
async function connectDB() {
  await client.connect();
//   give our db name we created in mongodb atlas
  db = client.db('testdb');
  console.log('Connected to MongoDB');
  return db;
}

function getDB() {
  if (!db) throw new Error('Database not connected');
  return db;
}

async function closeDB() {
  await client.close();
  console.log('MongoDB connection closed');
}
// exporting the functions to be used in teh index file
module.exports = { connectDB, getDB, closeDB };
