import { connectToDatabase } from './mongodb';

export type Creator = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  banner: string;
  category: string;
  accentColor: string;
  description: string;
  biography: string;
  youtubeLink?: string;
  triggers?: {
    id: string;
    triggerWord: string;
    triggerSentence: string;
    replyMessage: string;
  }[];
};

export async function getCreators(): Promise<Creator[]> {
  try {
    const { db } = await connectToDatabase();
    const creators = await db.collection('creators').find({}).toArray();
    // Map _id out since we use our own string `id` field.
    return creators.map(c => {
      const rest = { ...c } as Record<string, unknown>;
      delete rest._id;
      return rest as Creator;
    });
  } catch (error) {
    console.error("Error reading creators from MongoDB:", error);
    return [];
  }
}

export async function saveCreator(creator: Creator) {
  try {
    const { db } = await connectToDatabase();
    await db.collection('creators').updateOne(
      { id: creator.id },
      { $set: creator },
      { upsert: true }
    );
  } catch (error) {
    console.error("Error saving creator to MongoDB:", error);
  }
}

export async function deleteCreator(id: string) {
  try {
    const { db } = await connectToDatabase();
    await db.collection('creators').deleteOne({ id });
  } catch (error) {
    console.error("Error deleting creator from MongoDB:", error);
  }
}
