import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { SearchModal } from './components/search/SearchModal';
import { AddBookmarkModal } from './components/bookmark/AddBookmarkModal';
import { Kbd } from './components/shared/Kbd';
import { Plus, Sparkles } from 'lucide-react';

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
    <div className="min-h-screen bg-[#000000]">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/20 via-purple-900/20 to-pink-900/20 pointer-events-none" />
      
      <div className="relative container mx-auto px-4 py-16">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <Sparkles className="h-8 w-8 text-indigo-500" />
              <h1 className="text-6xl font-bold bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                DevMark
              </h1>
              <Sparkles className="h-8 w-8 text-indigo-500" />
            </div>
            <p className="text-xl text-zinc-400 mb-8">
              轻量级开发者书签工具
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#09090b] border border-zinc-800 rounded-lg shadow-xl"
          >
            <span className="text-zinc-300">按下</span>
            <Kbd>⌘</Kbd>
            <span className="text-zinc-600">+</span>
            <Kbd>K</Kbd>
            <span className="text-zinc-300">开始搜索</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-12"
          >
            <button
              onClick={() => setIsAddBookmarkOpen(true)}
              className="group inline-flex items-center justify-center w-16 h-16 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full shadow-lg shadow-indigo-600/30 transition-all duration-300 hover:scale-110 hover:shadow-xl hover:shadow-indigo-600/50"
            >
              <Plus className="h-8 w-8 transition-transform group-hover:rotate-90" />
            </button>
            <p className="mt-3 text-sm text-zinc-500">添加书签</p>
          </motion.div>
        </div>
      </div>

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <AddBookmarkModal isOpen={isAddBookmarkOpen} onClose={() => setIsAddBookmarkOpen(false)} />
    </div>
  );
}

export default App;
