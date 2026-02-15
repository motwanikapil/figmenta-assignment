import { MongoClient, ServerApiVersion } from 'mongodb';
import { Bookmark } from '@/lib/types';

// Replace the uri string with your MongoDB deployment's connection string.
const MONGODB_URI = process.env.MONGO_URI || '';

if (!MONGODB_URI) {
  throw new Error('Please add your Mongo URI to .env.local');
}

const client = new MongoClient(MONGODB_URI, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

let isConnected = false;

export async function connectToDatabase() {
  if (!isConnected) {
    await client.connect();
    await client.db('figmenta-assignment').command({ ping: 1 });
    
    // Create indexes for better performance
    const db = client.db('figmenta-assignment');
    const bookmarksCollection = db.collection<Bookmark>('bookmarks');
    
    // Create index on tags field for faster filtering
    await bookmarksCollection.createIndex({ tags: 1 });
    
    // Create index on createdAt field for faster sorting
    await bookmarksCollection.createIndex({ createdAt: -1 });
    
    // Create index on url field for faster searching
    await bookmarksCollection.createIndex({ url: 1 });
    
    isConnected = true;
  }
  return client.db('figmenta-assignment');
}

export async function getBookmarksCollection() {
  const db = await connectToDatabase();
  return db.collection<Bookmark>('bookmarks');
}