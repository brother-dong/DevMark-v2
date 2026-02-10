interface KbdProps {
  children: React.ReactNode;
}

export const Kbd = ({ children }: KbdProps) => {
  return (
    <kbd className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded-lg">
      {children}
    </kbd>
  );
};
