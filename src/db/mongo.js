// src/db/mongo.js
import { MongoClient } from "mongodb";
import dotenv from "dotenv";
dotenv.config();

const client = new MongoClient(process.env.MONGO_URI);
let db;

export async function connectDB() {
  if (db) return db;
  await client.connect();
  db = client.db(process.env.MONGO_DB);
  // Create text index over name + description (useful fallback)
  await db.collection("items").createIndex({ name: "text", description: "text" });
  console.log("MongoDB connected + text index created");
  return db;
}

export function getDB() {
  return db;
}
