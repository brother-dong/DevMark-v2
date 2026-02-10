import { useState } from 'react';
import { Dialog } from '@headlessui/react';
import { motion, AnimatePresence } from 'framer-motion';
import { SearchInput } from './SearchInput';
import { ResultList } from './ResultList';
import { Bookmark } from '../../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal = ({ isOpen, onClose }: SearchModalProps) => {
  const [searchResults, setSearchResults] = useState<Bookmark[]>([]);

  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog static as="div" className="relative z-50" open={isOpen} onClose={onClose}>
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
                className="w-full max-w-2xl"
              >
                <Dialog.Panel className="overflow-hidden rounded-lg bg-[#09090b] border border-zinc-800 shadow-2xl shadow-black/50">
                  {/* Header */}
                  <div className="border-b border-zinc-800 px-6 py-4">
                    <Dialog.Title className="text-lg font-semibold text-zinc-100">
                      搜索书签
                    </Dialog.Title>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <SearchInput onClose={onClose} onSearchResultsChange={setSearchResults} />
                    <ResultList onClose={onClose} searchResults={searchResults} />
                  </div>
                </Dialog.Panel>
              </motion.div>
            </div>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};
