import { NextResponse } from 'next/server';
import { getCreators, saveCreator, deleteCreator, Creator } from '@/lib/dataStore';

export const dynamic = 'force-dynamic';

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

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: "ID is required" }, { status: 400 });
    
    await deleteCreator(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
