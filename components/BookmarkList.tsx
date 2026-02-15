'use client';

import { Bookmark } from '@/lib/types';
import EditBookmarkForm from './EditBookmarkForm';
import { useState } from 'react';

interface BookmarkListProps {
  bookmarks: Bookmark[];
  onBookmarkUpdated: () => void;
  onBookmarkDeleted: () => void;
  activeTag: string | null;
  onClearFilter: () => void;
}

export default function BookmarkList({ 
  bookmarks, 
  onBookmarkUpdated, 
  onBookmarkDeleted,
  activeTag,
  onClearFilter
}: BookmarkListProps) {
  const [editingBookmarkId, setEditingBookmarkId] = useState<string | null>(null);

  const handleEditCancel = () => {
    setEditingBookmarkId(null);
  };

  return (
    <div>
      {activeTag && (
        <div className="mb-4 flex items-center">
          <span className="text-gray-700 mr-2">Filtering by tag:</span>
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
            {activeTag}
          </span>
          <button 
            onClick={onClearFilter}
            className="ml-2 text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Clear filter
          </button>
        </div>
      )}
      
      {bookmarks.length === 0 ? (
        <div className="text-center py-8 bg-white rounded-lg shadow">
          <p className="text-gray-500">No bookmarks found</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {bookmarks.map((bookmark) => (
            <div key={bookmark.id} className="bg-white rounded-lg shadow overflow-hidden">
              {editingBookmarkId === bookmark.id ? (
                <EditBookmarkForm
                  bookmark={bookmark}
                  onSave={onBookmarkUpdated}
                  onCancel={handleEditCancel}
                />
              ) : (
                <div className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-gray-900 truncate">
                        <a 
                          href={bookmark.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {bookmark.title}
                        </a>
                      </h3>
                      <p className="text-sm text-gray-500 truncate">{bookmark.url}</p>
                      
                      {bookmark.description && (
                        <p className="mt-2 text-gray-700 line-clamp-2">
                          {bookmark.description}
                        </p>
                      )}
                      
                      <div className="mt-2 flex flex-wrap gap-1">
                        {bookmark.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex space-x-2 ml-4">
                      <button
                        onClick={() => setEditingBookmarkId(bookmark.id)}
                        className="text-sm font-medium text-blue-600 hover:text-blue-900"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Are you sure you want to delete this bookmark?')) {
                            handleDelete(bookmark.id);
                          }
                        }}
                        className="text-sm font-medium text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                  
                  <div className="mt-2 text-xs text-gray-500">
                    Added: {new Date(bookmark.createdAt).toLocaleDateString()}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );

  async function handleDelete(id: string) {
    try {
      const response = await fetch(`/api/bookmarks/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        onBookmarkDeleted();
      } else {
        console.error('Failed to delete bookmark');
      }
    } catch (error) {
      console.error('Error deleting bookmark:', error);
    }
  }
}