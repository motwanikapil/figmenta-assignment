'use client';

import { useRouter } from 'next/navigation';
import AddBookmarkForm from '@/components/AddBookmarkForm';

export default function AddBookmarkPage() {
  const router = useRouter();

  const handleBookmarkAdded = () => {
    // Redirect back to the main page after adding a bookmark
    router.push('/');
    router.refresh(); // Refresh to show the newly added bookmark
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Add New Bookmark</h1>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <AddBookmarkForm onBookmarkAdded={handleBookmarkAdded} />
          
          <div className="mt-6">
            <button
              onClick={() => router.push('/')}
              className="py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Back to Bookmarks
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}