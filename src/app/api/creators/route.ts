import { NextResponse } from 'next/server';
import { getCreators, saveCreator, Creator } from '@/lib/dataStore';

export async function GET() {
  const creators = await getCreators();
  return NextResponse.json(creators);
}

export async function POST(req: Request) {
  try {
    const newCreator: Creator = await req.json();
    await saveCreator(newCreator);
    return NextResponse.json({ success: true, creator: newCreator });
  } catch {
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
