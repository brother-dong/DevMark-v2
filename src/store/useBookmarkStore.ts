import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Bookmark } from '../types';

// Helper function to process tags: trim, remove empty strings, and deduplicate
const processTags = (tags: string[]): string[] => {
  return Array.from(
    new Set(
      tags
        .map((tag) => tag.trim())
        .filter((tag) => tag.length > 0)
    )
  );
};

interface BookmarkStore {
  bookmarks: Bookmark[];
  addBookmark: (bookmark: Omit<Bookmark, 'id' | 'createdAt' | 'lastAccessed'>) => void;
  removeBookmark: (id: string) => void;
  updateLastAccessed: (id: string) => void;
}

export const useBookmarkStore = create<BookmarkStore>()(
  persist(
    (set) => ({
      bookmarks: [],
      addBookmark: (bookmarkData) => {
        const newBookmark: Bookmark = {
          ...bookmarkData,
          tags: processTags(bookmarkData.tags),
          id: crypto.randomUUID(),
          createdAt: Date.now(),
          lastAccessed: Date.now(),
        };
        set((state) => ({
          bookmarks: [...state.bookmarks, newBookmark],
        }));
      },
      removeBookmark: (id) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter((bookmark) => bookmark.id !== id),
        }));
      },
      updateLastAccessed: (id) => {
        set((state) => ({
          bookmarks: state.bookmarks.map((bookmark) =>
            bookmark.id === id
              ? { ...bookmark, lastAccessed: Date.now() }
              : bookmark
          ),
        }));
      },
    }),
    {
      name: 'devmark-storage',
    }
  )
);

// Export processTags for testing purposes
export { processTags };
