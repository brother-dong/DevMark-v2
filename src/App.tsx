import { useState, useEffect } from 'react';
import { SearchModal } from './components/search/SearchModal';
import { AddBookmarkModal } from './components/bookmark/AddBookmarkModal';
import { Kbd } from './components/shared/Kbd';

function App() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAddBookmarkOpen, setIsAddBookmarkOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K to open search
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">DevMark</h1>
          <p className="text-xl text-gray-600 mb-8">
            轻量级开发者书签工具
          </p>
          
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-lg shadow-md">
            <span className="text-gray-700">按下</span>
            <Kbd>⌘</Kbd>
            <span className="text-gray-400">+</span>
            <Kbd>K</Kbd>
            <span className="text-gray-700">开始搜索</span>
          </div>

          <div className="mt-8">
            <button
              onClick={() => setIsAddBookmarkOpen(true)}
              className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-colors text-3xl font-light"
            >
              +
            </button>
            <p className="mt-2 text-sm text-gray-600">添加书签</p>
          </div>
        </div>
      </div>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <AddBookmarkModal isOpen={isAddBookmarkOpen} onClose={() => setIsAddBookmarkOpen(false)} />
    </div>
  );
}

export default App;
