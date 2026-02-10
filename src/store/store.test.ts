import { describe, it, expect, beforeEach } from 'vitest';
import { processTags, useBookmarkStore } from './useBookmarkStore';

describe('Tag Processing', () => {
  describe('processTags', () => {
    it('should trim whitespace from tags', () => {
      const input = [' React ', '  Hooks  ', ' TypeScript '];
      const result = processTags(input);
      expect(result).toEqual(['React', 'Hooks', 'TypeScript']);
    });

    it('should remove empty strings', () => {
      const input = ['React', '', 'JS', ' ', '   '];
      const result = processTags(input);
      expect(result).toEqual(['React', 'JS']);
    });

    it('should deduplicate tags', () => {
      const input = ['React', 'React', 'JS', 'React', 'TypeScript'];
      const result = processTags(input);
      expect(result).toEqual(['React', 'JS', 'TypeScript']);
    });

    it('should handle combined scenarios: trim, remove empty, and deduplicate', () => {
      const input = [' React ', '  React  ', '', 'JS', '  JS  ', ' '];
      const result = processTags(input);
      expect(result).toEqual(['React', 'JS']);
    });

    it('should return empty array for empty input', () => {
      const result = processTags([]);
      expect(result).toEqual([]);
    });

    it('should return empty array for all empty strings', () => {
      const result = processTags(['', ' ', '   ']);
      expect(result).toEqual([]);
    });
  });
});

describe('Bookmark Store', () => {
  beforeEach(() => {
    // Reset store before each test
    useBookmarkStore.setState({ bookmarks: [] });
  });

  describe('addBookmark', () => {
    it('should add a bookmark with processed tags', () => {
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Test Bookmark',
        url: 'https://example.com',
        tags: [' React ', 'JS', '  React  '],
      });

      const bookmarks = useBookmarkStore.getState().bookmarks;
      expect(bookmarks).toHaveLength(1);
      expect(bookmarks[0].tags).toEqual(['React', 'JS']);
    });

    it('should add a bookmark with unique id', () => {
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Bookmark 1',
        url: 'https://example1.com',
        tags: ['tag1'],
      });
      store.addBookmark({
        title: 'Bookmark 2',
        url: 'https://example2.com',
        tags: ['tag2'],
      });

      const bookmarks = useBookmarkStore.getState().bookmarks;
      expect(bookmarks).toHaveLength(2);
      expect(bookmarks[0].id).not.toBe(bookmarks[1].id);
    });

    it('should set createdAt and lastAccessed timestamps', () => {
      const store = useBookmarkStore.getState();
      const beforeTime = Date.now();
      store.addBookmark({
        title: 'Test Bookmark',
        url: 'https://example.com',
        tags: ['test'],
      });
      const afterTime = Date.now();

      const bookmark = useBookmarkStore.getState().bookmarks[0];
      expect(bookmark.createdAt).toBeGreaterThanOrEqual(beforeTime);
      expect(bookmark.createdAt).toBeLessThanOrEqual(afterTime);
      expect(bookmark.lastAccessed).toBeGreaterThanOrEqual(beforeTime);
      expect(bookmark.lastAccessed).toBeLessThanOrEqual(afterTime);
    });

    it('should handle tags with only whitespace', () => {
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Test Bookmark',
        url: 'https://example.com',
        tags: ['   ', '', '  '],
      });

      const bookmark = useBookmarkStore.getState().bookmarks[0];
      expect(bookmark.tags).toEqual([]);
    });
  });

  describe('removeBookmark', () => {
    it('should remove a bookmark by id', () => {
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Bookmark 1',
        url: 'https://example1.com',
        tags: ['tag1'],
      });
      store.addBookmark({
        title: 'Bookmark 2',
        url: 'https://example2.com',
        tags: ['tag2'],
      });

      const bookmarks = useBookmarkStore.getState().bookmarks;
      const idToRemove = bookmarks[0].id;
      store.removeBookmark(idToRemove);

      const updatedBookmarks = useBookmarkStore.getState().bookmarks;
      expect(updatedBookmarks).toHaveLength(1);
      expect(updatedBookmarks[0].title).toBe('Bookmark 2');
    });

    it('should handle removing non-existent id', () => {
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Test Bookmark',
        url: 'https://example.com',
        tags: ['test'],
      });

      store.removeBookmark('non-existent-id');

      const bookmarks = useBookmarkStore.getState().bookmarks;
      expect(bookmarks).toHaveLength(1);
    });
  });

  describe('updateLastAccessed', () => {
    it('should update lastAccessed timestamp', async () => {
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Test Bookmark',
        url: 'https://example.com',
        tags: ['test'],
      });

      const bookmark = useBookmarkStore.getState().bookmarks[0];
      const originalLastAccessed = bookmark.lastAccessed;

      // Wait a bit to ensure timestamp difference
      await new Promise((resolve) => setTimeout(resolve, 10));

      store.updateLastAccessed(bookmark.id);

      const updatedBookmark = useBookmarkStore.getState().bookmarks[0];
      expect(updatedBookmark.lastAccessed).toBeGreaterThan(originalLastAccessed);
    });

    it('should not affect other bookmarks', async () => {
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Bookmark 1',
        url: 'https://example1.com',
        tags: ['tag1'],
      });
      store.addBookmark({
        title: 'Bookmark 2',
        url: 'https://example2.com',
        tags: ['tag2'],
      });

      const bookmarks = useBookmarkStore.getState().bookmarks;
      const originalLastAccessed1 = bookmarks[0].lastAccessed;
      const originalLastAccessed2 = bookmarks[1].lastAccessed;

      await new Promise((resolve) => setTimeout(resolve, 10));

      store.updateLastAccessed(bookmarks[0].id);

      const updatedBookmarks = useBookmarkStore.getState().bookmarks;
      expect(updatedBookmarks[0].lastAccessed).toBeGreaterThan(originalLastAccessed1);
      expect(updatedBookmarks[1].lastAccessed).toBe(originalLastAccessed2);
    });
  });
});
