import { useState, useEffect } from 'react';
import { useBookmarkStore } from '../../store/useBookmarkStore';
import { Bookmark } from '../../types';

interface ResultListProps {
  onClose: () => void;
  searchResults: Bookmark[];
}

export const ResultList = ({ onClose, searchResults }: ResultListProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const updateLastAccessed = useBookmarkStore((state) => state.updateLastAccessed);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.min(prev + 1, searchResults.length - 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Enter' && searchResults.length > 0) {
        e.preventDefault();
        const selectedBookmark = searchResults[selectedIndex];
        if (selectedBookmark) {
          // Update lastAccessed timestamp
          updateLastAccessed(selectedBookmark.id);
          // Open URL in new tab
          window.open(selectedBookmark.url, '_blank');
          // Close modal
          onClose();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [searchResults, selectedIndex, updateLastAccessed, onClose]);

  // Reset selection when search results change
  useEffect(() => {
    setSelectedIndex(0);
  }, [searchResults]);

  if (searchResults.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        <p>暂无书签</p>
        <p className="text-sm mt-2">使用 + 按钮添加新书签</p>
      </div>
    );
  }

  return (
    <div className="max-h-96 overflow-y-auto">
      <ul className="space-y-2">
        {searchResults.map((bookmark, index) => (
          <li
            key={bookmark.id}
            className={`p-3 rounded-lg cursor-pointer transition-colors ${
              index === selectedIndex
                ? 'bg-blue-50 border-blue-200 border'
                : 'hover:bg-gray-50 border border-transparent'
            }`}
            onClick={() => {
              // Update lastAccessed timestamp
              updateLastAccessed(bookmark.id);
              // Open URL in new tab
              window.open(bookmark.url, '_blank');
              // Close modal
              onClose();
            }}
          >
            <div className="font-medium text-gray-900">{bookmark.title}</div>
            <div className="text-sm text-gray-500 truncate">{bookmark.url}</div>
            {bookmark.tags.length > 0 && (
              <div className="flex gap-1 mt-2">
                {bookmark.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};
