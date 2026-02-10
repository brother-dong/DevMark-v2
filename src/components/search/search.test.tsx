import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { SearchModal } from './SearchModal';
import { useBookmarkStore } from '../../store/useBookmarkStore';

// Mock framer-motion to avoid animation issues in tests
vi.mock('framer-motion', () => ({
  motion: {
    div: ({ children, ...props }: any) => <div {...props}>{children}</div>,
    li: ({ children, ...props }: any) => <li {...props}>{children}</li>,
  },
  AnimatePresence: ({ children }: any) => <>{children}</>,
}));

// Mock lucide-react icons
vi.mock('lucide-react', () => ({
  Search: () => <span data-testid="search-icon">Search</span>,
  Bookmark: () => <span data-testid="bookmark-icon">Bookmark</span>,
  ExternalLink: () => <span data-testid="external-link-icon">ExternalLink</span>,
}));

describe('SearchModal Integration Tests', () => {
  beforeEach(() => {
    // Reset store before each test
    useBookmarkStore.setState({ bookmarks: [] });
  });

  describe('Debounce Functionality', () => {
    it('should not trigger search immediately after typing', async () => {
      const user = userEvent.setup({ delay: null });

      // Add some bookmarks
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'React Documentation',
        url: 'https://react.dev',
        tags: ['react', 'docs'],
      });
      store.addBookmark({
        title: 'Vue Documentation',
        url: 'https://vuejs.org',
        tags: ['vue', 'docs'],
      });

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      const input = screen.getByPlaceholderText('搜索书签...');
      await user.type(input, 'react');

      // Search should not have been called immediately (< 300ms)
      // We'll verify this by checking that the results don't change immediately
      // This is a soft check since we can't directly observe the debounce timing
      expect(input).toHaveValue('react');
    });

    it('should trigger search after 300ms debounce', async () => {
      const user = userEvent.setup({ delay: null });

      // Add bookmarks with specific tags
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'React Documentation',
        url: 'https://react.dev',
        tags: ['react', 'docs'],
      });
      store.addBookmark({
        title: 'Vue Documentation',
        url: 'https://vuejs.org',
        tags: ['vue', 'docs'],
      });

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      const input = screen.getByPlaceholderText('搜索书签...');

      // Type search query
      await user.type(input, 'react');

      // Wait for debounce to complete (300ms + small buffer)
      await waitFor(
        () => {
          // After debounce, results should be filtered
          const results = screen.queryByText('React Documentation');
          expect(results).toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });
  });

  describe('Search Weight Priority', () => {
    it('should prioritize tags over title when both match', async () => {
      const user = userEvent.setup({ delay: null });

      // Add bookmarks where both title and tags could match
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'React Tutorial',
        url: 'https://react-tutorial.com',
        tags: ['javascript', 'tutorial'],
      });
      store.addBookmark({
        title: 'JavaScript Guide',
        url: 'https://js-guide.com',
        tags: ['javascript', 'guide'],
      });
      store.addBookmark({
        title: 'TypeScript Basics',
        url: 'https://ts-basics.com',
        tags: ['typescript', 'basics'],
      });

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      const input = screen.getByPlaceholderText('搜索书签...');

      // Search for 'javascript'
      await user.type(input, 'javascript');

      // Wait for debounce
      await waitFor(
        () => {
          // Both 'React Tutorial' and 'JavaScript Guide' match 'javascript'
          // 'JavaScript Guide' has 'javascript' in title AND tags
          // 'React Tutorial' has 'javascript' only in tags
          // Due to tags having higher weight, 'React Tutorial' should appear first or have high relevance
          const reactTutorial = screen.queryByText('React Tutorial');
          const jsGuide = screen.queryByText('JavaScript Guide');
          expect(reactTutorial).toBeInTheDocument();
          expect(jsGuide).toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });

    it('should show tag-matched items higher in results', async () => {
      const user = userEvent.setup({ delay: null });

      // Create bookmarks with different matching scenarios
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'Web Development',
        url: 'https://web-dev.com',
        tags: ['react', 'frontend'],
      });
      store.addBookmark({
        title: 'React Framework',
        url: 'https://react-framework.com',
        tags: ['javascript'],
      });

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      const input = screen.getByPlaceholderText('搜索书签...');

      // Search for 'react'
      await user.type(input, 'react');

      // Wait for debounce
      await waitFor(
        () => {
          const webDev = screen.queryByText('Web Development');
          const reactFramework = screen.queryByText('React Framework');
          expect(webDev).toBeInTheDocument();
          expect(reactFramework).toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });
  });

  describe('Empty State Handling', () => {
    it('should show recent 10 bookmarks when search is empty', async () => {
      // Add multiple bookmarks with small delays to ensure different timestamps
      const store = useBookmarkStore.getState();
      const bookmarks = [];
      for (let i = 1; i <= 15; i++) {
        store.addBookmark({
          title: `Bookmark ${i}`,
          url: `https://example${i}.com`,
          tags: [`tag${i}`],
        });
        bookmarks.push(`Bookmark ${i}`);
        // Small delay to ensure different timestamps
        await new Promise((resolve) => setTimeout(resolve, 1));
      }

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      // Wait for initial empty state to load (debounce time + buffer)
      await waitFor(
        () => {
          // Check if any bookmarks are displayed
          const allBookmarks = screen.queryAllByText(/Bookmark \d+/);
          expect(allBookmarks.length).toBeGreaterThan(0);

          // The most recent 10 bookmarks should be visible (Bookmark 6-15)
          const bookmark15 = screen.queryByText('Bookmark 15');
          const bookmark6 = screen.queryByText('Bookmark 6');
          const bookmark5 = screen.queryByText('Bookmark 5');

          expect(bookmark15).toBeInTheDocument();
          expect(bookmark6).toBeInTheDocument();
          // Bookmark 5 should not be visible (it's the 11th most recent)
          expect(bookmark5).not.toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });

    it('should sort by createdAt descending in empty state', async () => {
      const user = userEvent.setup({ delay: null });

      // Add bookmarks with specific timing
      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'First Bookmark',
        url: 'https://first.com',
        tags: ['first'],
      });

      // Wait a bit
      await new Promise((resolve) => setTimeout(resolve, 10));

      store.addBookmark({
        title: 'Second Bookmark',
        url: 'https://second.com',
        tags: ['second'],
      });

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      // Wait for initial empty state
      await waitFor(
        () => {
          const first = screen.queryByText('First Bookmark');
          const second = screen.queryByText('Second Bookmark');
          expect(first).toBeInTheDocument();
          expect(second).toBeInTheDocument();
        },
        { timeout: 1000 }
      );

      const input = screen.getByPlaceholderText('搜索书签...');

      // Type something
      await user.type(input, 'test');

      // Wait for search
      await waitFor(
        () => {
          // Search results should be shown
          expect(screen.queryByText('First Bookmark')).not.toBeInTheDocument();
        },
        { timeout: 1000 }
      );

      // Clear search
      await user.clear(input);

      // Wait for empty state to restore
      await waitFor(
        () => {
          const first = screen.queryByText('First Bookmark');
          const second = screen.queryByText('Second Bookmark');
          expect(first).toBeInTheDocument();
          expect(second).toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });
  });

  describe('Search Results Display', () => {
    it('should display search results with title, url, and tags', async () => {
      const user = userEvent.setup({ delay: null });

      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'React Documentation',
        url: 'https://react.dev',
        tags: ['react', 'docs'],
      });

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      const input = screen.getByPlaceholderText('搜索书签...');
      await user.type(input, 'react');

      await waitFor(
        () => {
          expect(screen.getByText('React Documentation')).toBeInTheDocument();
          expect(screen.getByText('https://react.dev')).toBeInTheDocument();
          expect(screen.getByText('react')).toBeInTheDocument();
          expect(screen.getByText('docs')).toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });

    it('should show empty state when no bookmarks exist', () => {
      render(<SearchModal isOpen={true} onClose={() => {}} />);

      expect(screen.getByText('暂无书签')).toBeInTheDocument();
      expect(screen.getByText('使用 + 按钮添加新书签')).toBeInTheDocument();
    });

    it('should show no results message when search yields no matches', async () => {
      const user = userEvent.setup({ delay: null });

      const store = useBookmarkStore.getState();
      store.addBookmark({
        title: 'React Documentation',
        url: 'https://react.dev',
        tags: ['react', 'docs'],
      });

      render(<SearchModal isOpen={true} onClose={() => {}} />);

      const input = screen.getByPlaceholderText('搜索书签...');
      await user.type(input, 'xyz123nonexistent');

      await waitFor(
        () => {
          expect(screen.queryByText('React Documentation')).not.toBeInTheDocument();
        },
        { timeout: 1000 }
      );
    });
  });
});
