import { Bookmark } from '@/lib/types';
import { getBookmarksCollection } from './mongodb';

// Helper function to validate URL
export function isValidUrl(urlString: string): boolean {
  try {
    const url = new URL(urlString);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch (error) {
    return false;
  }
}

// Helper function to validate bookmark data
export function validateBookmark(data: Partial<Bookmark>): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.url) {
    errors.push('URL is required');
  } else if (!isValidUrl(data.url)) {
    errors.push('URL must be valid');
  }

  if (!data.title) {
    errors.push('Title is required');
  } else if (data.title.length > 200) {
    errors.push('Title must be 200 characters or less');
  }

  if (data.description && data.description.length > 500) {
    errors.push('Description must be 500 characters or less');
  }

  if (data.tags && Array.isArray(data.tags) && data.tags.length > 5) {
    errors.push('Maximum 5 tags allowed per bookmark');
  }

  if (data.tags && Array.isArray(data.tags)) {
    const invalidTags = data.tags.filter(tag => typeof tag !== 'string' || tag.trim() === '');
    if (invalidTags.length > 0) {
      errors.push('Tags must be non-empty strings');
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

// Generate a unique ID
export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

// Get all bookmarks, with optional tag filtering
export async function getAllBookmarks(tag?: string): Promise<Bookmark[]> {
  const collection = await getBookmarksCollection();

  const query: any = {};
  if (tag) {
    query.tags = { $in: [tag.toLowerCase()] };
  }

  const bookmarks = await collection.find(query).sort({ createdAt: -1 }).toArray();
  return bookmarks;
}

// Get a bookmark by ID
export async function getBookmarkById(id: string): Promise<Bookmark | null> {
  const collection = await getBookmarksCollection();
  const bookmark = await collection.findOne({ id });
  return bookmark;
}

// Create a new bookmark
export async function createBookmark(data: Omit<Bookmark, 'id' | 'createdAt'>): Promise<Bookmark> {
  const collection = await getBookmarksCollection();
  
  const newBookmark: Bookmark = {
    id: generateId(),
    ...data,
    tags: data.tags?.map(tag => tag.toLowerCase()) || [],
    createdAt: new Date().toISOString()
  };
  
  await collection.insertOne(newBookmark);
  return newBookmark;
}

// Update an existing bookmark
export async function updateBookmark(id: string, data: Partial<Omit<Bookmark, 'id' | 'createdAt'>>): Promise<Bookmark | null> {
  const collection = await getBookmarksCollection();
  
  const updateData: any = { ...data };
  if (data.tags) {
    updateData.tags = data.tags.map(tag => tag.toLowerCase());
  }
  
  const result = await collection.updateOne(
    { id },
    { $set: updateData }
  );
  
  if (result.matchedCount === 0) {
    return null;
  }
  
  // Return the updated bookmark
  const updatedBookmark = await collection.findOne({ id });
  return updatedBookmark as Bookmark;
}

// Delete a bookmark by ID
export async function deleteBookmark(id: string): Promise<boolean> {
  const collection = await getBookmarksCollection();
  const result = await collection.deleteOne({ id });
  return result.deletedCount > 0;
}

// Initialize with seed data
export async function initializeSeedData(): Promise<void> {
  const collection = await getBookmarksCollection();
  
  // Check if there are any bookmarks already
  const count = await collection.countDocuments();
  if (count > 0) {
    return; // Don't reinitialize if already populated
  }

  const seedBookmarks: Omit<Bookmark, 'id'>[] = [
    {
      url: 'https://nextjs.org',
      title: 'Next.js Documentation',
      description: 'The React Framework for Production',
      tags: ['react', 'framework', 'documentation'],
      createdAt: new Date().toISOString()
    },
    {
      url: 'https://tailwindcss.com',
      title: 'Tailwind CSS',
      description: 'Rapidly build modern websites without ever leaving your HTML',
      tags: ['css', 'styling', 'utility'],
      createdAt: new Date().toISOString()
    },
    {
      url: 'https://github.com',
      title: 'GitHub',
      description: 'Where the world builds software',
      tags: ['development', 'repository', 'collaboration'],
      createdAt: new Date().toISOString()
    },
    {
      url: 'https://stackoverflow.com',
      title: 'Stack Overflow',
      description: 'Where Developers Learn, Share, & Build Careers',
      tags: ['community', 'qa', 'programming'],
      createdAt: new Date().toISOString()
    },
    {
      url: 'https://developer.mozilla.org',
      title: 'MDN Web Docs',
      description: 'Resources for Developers, by Developers',
      tags: ['documentation', 'web', 'learning'],
      createdAt: new Date().toISOString()
    }
  ];

  // Insert all seed bookmarks
  for (const seed of seedBookmarks) {
    await createBookmark({
      url: seed.url,
      title: seed.title,
      description: seed.description,
      tags: seed.tags
    });
  }
}