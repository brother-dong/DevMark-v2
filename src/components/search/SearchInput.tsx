import { useEffect, useRef, useState, useCallback } from 'react';
import Fuse from 'fuse.js';
import debounce from 'lodash.debounce';
import { Search } from 'lucide-react';
import { useBookmarkStore } from '../../store/useBookmarkStore';
import { Kbd } from '../shared/Kbd';
import { Bookmark } from '../../types';

interface SearchInputProps {
  onClose: () => void;
  onSearchResultsChange: (results: Bookmark[]) => void;
}

export const SearchInput = ({ onClose, onSearchResultsChange }: SearchInputProps) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const fuseRef = useRef<Fuse<Bookmark> | null>(null);
  const bookmarks = useBookmarkStore((state) => state.bookmarks);

  // Initialize Fuse.js with tags having higher weight than title
  useEffect(() => {
    fuseRef.current = new Fuse(bookmarks, {
      keys: [
        { name: 'tags', weight: 2 },
        { name: 'title', weight: 1 }
      ],
      threshold: 0.4,
      includeScore: true,
    });
  }, [bookmarks]);

  // Auto-focus on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((searchQuery: string, currentBookmarks: Bookmark[], currentFuse: Fuse<Bookmark> | null) => {
      if (searchQuery.trim() === '') {
        // Empty state: show recent 10 bookmarks sorted by createdAt descending
        const recentBookmarks = [...currentBookmarks]
          .sort((a, b) => b.createdAt - a.createdAt)
          .slice(0, 10);
        onSearchResultsChange(recentBookmarks);
      } else {
        // Perform fuzzy search
        if (currentFuse) {
          const results = currentFuse.search(searchQuery);
          onSearchResultsChange(results.map((result) => result.item));
        }
      }
    }, 300),
    [onSearchResultsChange]
  );

  // Handle search with debounce
  useEffect(() => {
    debouncedSearch(query, bookmarks, fuseRef.current);
    return () => {
      debouncedSearch.cancel();
    };
  }, [query, bookmarks, debouncedSearch]);

  // Handle keyboard events
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="mb-4">
      <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500">
          <Search className="h-5 w-5" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="搜索书签..."
          className="w-full bg-[#18181b] border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 rounded-lg pl-12 pr-20 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:ring-offset-2 focus:ring-offset-[#09090b] transition-all duration-200"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-2">
          <Kbd>Esc</Kbd>
        </div>
      </div>
    </div>
  );
};
