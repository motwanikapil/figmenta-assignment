import { NextRequest } from 'next/server';
import { 
  getBookmarkById,
  updateBookmark,
  deleteBookmark,
  validateBookmark,
  initializeSeedData 
} from '@/lib/bookmark-service';

// Helper function to extract ID from URL
function getIdFromUrl(request: NextRequest): string | null {
  const url = new URL(request.url);
  const parts = url.pathname.split('/');
  return parts[parts.length - 1] || null;
}

// PUT /api/bookmarks/:id - Update an existing bookmark
export async function PUT(request: NextRequest) {
  try {
    // Initialize seed data if not already done
    await initializeSeedData();
    
    const id = getIdFromUrl(request);
    
    if (!id) {
      return Response.json(
        { error: 'Bookmark ID is required' },
        { status: 400 }
      );
    }
    
    const body = await request.json();
    
    // Validate the incoming data
    const { isValid, errors } = validateBookmark(body);
    if (!isValid) {
      return Response.json(
        { error: 'Validation failed', details: errors },
        { status: 400 }
      );
    }
    
    // Update the bookmark
    const updatedBookmark = await updateBookmark(id, {
      url: body.url,
      title: body.title,
      description: body.description,
      tags: body.tags || []
    });
    
    if (!updatedBookmark) {
      return Response.json(
        { error: 'Bookmark not found' },
        { status: 404 }
      );
    }
    
    return Response.json(updatedBookmark);
  } catch (error) {
    console.error('Error updating bookmark:', error);
    return Response.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}

// DELETE /api/bookmarks/:id - Delete a bookmark
export async function DELETE(request: NextRequest) {
  try {
    // Initialize seed data if not already done
    await initializeSeedData();
    
    const id = getIdFromUrl(request);
    
    if (!id) {
      return Response.json(
        { error: 'Bookmark ID is required' },
        { status: 400 }
      );
    }
    
    // Attempt to delete the bookmark
    const deleted = await deleteBookmark(id);
    
    if (!deleted) {
      return Response.json(
        { error: 'Bookmark not found' },
        { status: 404 }
      );
    }
    
    return Response.json({ message: 'Bookmark deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting bookmark:', error);
    return Response.json(
      { error: 'Internal server error' }, 
      { status: 500 }
    );
  }
}