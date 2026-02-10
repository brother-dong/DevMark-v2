import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bookmark, ExternalLink } from 'lucide-react';
import { useBookmarkStore } from '../../store/useBookmarkStore';
import { Bookmark as BookmarkType } from '../../types';

interface ResultListProps {
  onClose: () => void;
  searchResults: BookmarkType[];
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
      <div className="flex flex-col items-center justify-center py-16 text-zinc-500">
        <Bookmark className="h-16 w-16 mb-4 opacity-50" />
        <p className="text-lg font-medium">暂无书签</p>
        <p className="text-sm mt-2">使用 + 按钮添加新书签</p>
      </div>
    );
  }

  return (
    <div className="max-h-96 overflow-y-auto">
      <ul className="space-y-1">
        <AnimatePresence mode="popLayout">
          {searchResults.map((bookmark, index) => (
            <motion.li
              key={bookmark.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15, delay: index * 0.02 }}
              layout
              className={`group relative rounded-lg cursor-pointer transition-all duration-200 ${
                index === selectedIndex
                  ? 'bg-indigo-500/10 border-indigo-500/50 border'
                  : 'hover:bg-zinc-800/50 border border-transparent'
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
              <div className="p-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-zinc-100 group-hover:text-indigo-400 transition-colors">
                      {bookmark.title}
                    </div>
                    <div className="text-sm text-zinc-500 truncate mt-1 flex items-center gap-1">
                      <ExternalLink className="h-3 w-3 flex-shrink-0" />
                      {bookmark.url}
                    </div>
                  </div>
                  {index === selectedIndex && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-indigo-400"
                    >
                      <Bookmark className="h-5 w-5" />
                    </motion.div>
                  )}
                </div>
                {bookmark.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {bookmark.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-xs bg-zinc-800 text-zinc-400 rounded border border-zinc-700 group-hover:border-zinc-600 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
};
