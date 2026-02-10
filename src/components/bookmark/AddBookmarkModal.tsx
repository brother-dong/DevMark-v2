import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useBookmarkStore } from '../../store/useBookmarkStore';

interface AddBookmarkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddBookmarkModal = ({ isOpen, onClose }: AddBookmarkModalProps) => {
  const [title, setTitle] = useState('');
  const [url, setUrl] = useState('');
  const [tags, setTags] = useState('');
  const addBookmark = useBookmarkStore((state) => state.addBookmark);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !url.trim()) {
      return;
    }

    // 处理标签：用逗号分割，去除空格，使用 Set 去重
    const processedTags = tags
      .split(',')
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    const uniqueTags = Array.from(new Set(processedTags));

    // 添加书签到 store
    addBookmark({
      title: title.trim(),
      url: url.trim(),
      tags: uniqueTags,
    });

    console.log('书签保存成功:', {
      title: title.trim(),
      url: url.trim(),
      tags: uniqueTags,
    });

    // 关闭模态框并清空表单
    setTitle('');
    setUrl('');
    setTags('');
    onClose();
  };

  const handleClose = () => {
    // 清空表单
    setTitle('');
    setUrl('');
    setTags('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog static as="div" className="relative z-50" open={isOpen} onClose={handleClose}>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                transition={{
                  duration: 0.2,
                  ease: [0.4, 0, 0.2, 1],
                }}
                className="w-full max-w-md"
              >
                <Dialog.Panel className="overflow-hidden rounded-lg bg-[#09090b] border border-zinc-800 shadow-2xl shadow-black/50">
                  {/* Header */}
                  <div className="border-b border-zinc-800 px-6 py-4">
                    <Dialog.Title className="text-lg font-semibold text-zinc-100">
                      添加书签
                    </Dialog.Title>
                  </div>

                  {/* Content */}
                  <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                      <label
                        htmlFor="title"
                        className="block text-sm font-medium text-zinc-400 mb-1"
                      >
                        标题
                      </label>
                      <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        className="w-full bg-[#18181b] border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:ring-offset-2 focus:ring-offset-[#09090b] transition-all duration-200"
                        placeholder="输入书签标题"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="url"
                        className="block text-sm font-medium text-zinc-400 mb-1"
                      >
                        URL
                      </label>
                      <input
                        type="url"
                        id="url"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        className="w-full bg-[#18181b] border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:ring-offset-2 focus:ring-offset-[#09090b] transition-all duration-200"
                        placeholder="https://example.com"
                        required
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="tags"
                        className="block text-sm font-medium text-zinc-400 mb-1"
                      >
                        标签
                      </label>
                      <input
                        type="text"
                        id="tags"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        className="w-full bg-[#18181b] border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent focus:ring-offset-2 focus:ring-offset-[#09090b] transition-all duration-200"
                        placeholder="用逗号分隔，例如：React, TypeScript"
                      />
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-4 py-2 text-sm font-medium text-zinc-400 bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                      >
                        取消
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors flex items-center gap-2"
                      >
                        <Plus className="h-4 w-4" />
                        保存
                      </button>
                    </div>
                  </form>
                </Dialog.Panel>
              </motion.div>
            </div>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};
