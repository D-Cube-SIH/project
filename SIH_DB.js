const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

let cachedDb = null;

async function connectDB() {
  if (cachedDb) return cachedDb;

  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");
    cachedDb = client.db("myDatabase"); // 👈 change this to your actual DB name
    return cachedDb;
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error);
    throw error;
  }
}

module.exports = connectDB; // 👈 export function directly
