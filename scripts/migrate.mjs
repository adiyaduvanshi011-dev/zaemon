import fs from 'fs';
import path from 'path';
import { MongoClient } from 'mongodb';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataFilePath = path.join(__dirname, '../src/data/creators.json');
const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/zaemon";

async function migrate() {
  console.log("Reading creators.json...");
  const fileContents = fs.readFileSync(dataFilePath, 'utf8');
  const creators = JSON.parse(fileContents);
  
  console.log(`Found ${creators.length} creators. Connecting to MongoDB at ${uri}...`);
  
  const client = await MongoClient.connect(uri);
  const db = client.db();
  
  const collection = db.collection('creators');
  
  let inserted = 0;
  for (const creator of creators) {
    await collection.updateOne(
      { id: creator.id },
      { $set: creator },
      { upsert: true }
    );
    inserted++;
  }
  
  console.log(`Successfully migrated ${inserted} creators to MongoDB.`);
  await client.close();
}

migrate().catch(console.error);
