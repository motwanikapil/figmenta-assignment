'use client';

import { useState, useEffect } from 'react';
import { Bookmark } from '@/lib/types';
import BookmarkList from '@/components/BookmarkList';
import Link from 'next/link';

export default function BookmarkManagerPage() {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [filteredBookmarks, setFilteredBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  // Load bookmarks on component mount
  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const response = await fetch('/api/bookmarks');
        if (response.ok) {
          const allBookmarks = await response.json();
          setBookmarks(allBookmarks);
          setFilteredBookmarks(allBookmarks);
        } else {
          console.error('Failed to fetch bookmarks:', response.status);
        }
      } catch (error) {
        console.error('Error fetching bookmarks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookmarks();
  }, []);

  // Apply filtering and search
  useEffect(() => {
    let result = [...bookmarks];

    // Apply tag filter if active
    if (activeTag) {
      result = result.filter(bookmark =>
        bookmark.tags.some(tag => tag.toLowerCase() === activeTag.toLowerCase())
      );
    }

    // Apply search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(bookmark =>
        bookmark.title.toLowerCase().includes(query) ||
        bookmark.url.toLowerCase().includes(query)
      );
    }

    setFilteredBookmarks(result);
  }, [bookmarks, activeTag, searchQuery]);

  // Function to refresh bookmarks after create/update/delete
  const refreshBookmarks = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/bookmarks');
      if (response.ok) {
        const allBookmarks = await response.json();
        setBookmarks(allBookmarks);
      } else {
        console.error('Failed to refresh bookmarks:', response.status);
      }
    } catch (error) {
      console.error('Error refreshing bookmarks:', error);
    } finally {
      setLoading(false);
    }
  };

  // Get all unique tags for filtering
  const allTags = Array.from(
    new Set(bookmarks.flatMap(bookmark => bookmark.tags))
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Bookmarks</h1>
          
          <div className="flex flex-col md:flex-row w-full md:w-auto gap-3">
            <div className="flex-1 min-w-0">
              <input
                type="text"
                placeholder="Search bookmarks..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <Link 
              href="/add-bookmark"
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg shadow-sm transition-colors duration-200 whitespace-nowrap flex-shrink-0"
            >
              Add New
            </Link>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex flex-wrap gap-2">
            <button
              className={`px-3 py-1 rounded-full text-sm ${
                !activeTag
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
              onClick={() => setActiveTag(null)}
            >
              All
            </button>

            {allTags.map(tag => (
              <button
                key={tag}
                className={`px-3 py-1 rounded-full text-sm ${
                  activeTag === tag
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
                onClick={() => setActiveTag(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-8">
            <p>Loading bookmarks...</p>
          </div>
        ) : (
          <BookmarkList
            bookmarks={filteredBookmarks}
            onBookmarkUpdated={refreshBookmarks}
            onBookmarkDeleted={refreshBookmarks}
            activeTag={activeTag}
            onClearFilter={() => setActiveTag(null)}
          />
        )}
      </div>
    </div>
  );
}