import { NextRequest } from 'next/server';
import { 
  getAllBookmarks, 
  createBookmark,
  validateBookmark,
  initializeSeedData 
} from '@/lib/bookmark-service';
import { Bookmark } from '@/lib/types';

// GET /api/bookmarks - Return all bookmarks with optional tag filtering
export async function GET(request: NextRequest) {
  try {
    // Initialize seed data if not already done
    await initializeSeedData();

    // Extract tag query parameter
    const tag = request.nextUrl.searchParams.get('tag');

    // Get bookmarks with optional tag filtering
    // Note: We're not using search parameter here because client-side filtering is implemented in the UI
    const bookmarks = await getAllBookmarks(tag || undefined);

    return Response.json(bookmarks);
  } catch (error) {
    console.error('Error fetching bookmarks:', error);
    return Response.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/bookmarks - Create a new bookmark
export async function POST(request: NextRequest) {
  try {
    // Initialize seed data if not already done
    await initializeSeedData();
    
    const body = await request.json();
    
    // Validate the incoming data
    const { isValid, errors } = validateBookmark(body);
    if (!isValid) {
      return Response.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      );
    }
    
    // Create the new bookmark
    const newBookmark = await createBookmark({
      url: body.url,
      title: body.title,
      description: body.description,
      tags: body.tags || []
    });
    
    return Response.json(newBookmark, { status: 201 });
  } catch (error) {
    console.error('Error creating bookmark:', error);
    return Response.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}