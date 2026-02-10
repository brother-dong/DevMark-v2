interface KbdProps {
  children: React.ReactNode;
}

export const Kbd = ({ children }: KbdProps) => {
  return (
    <kbd className="inline-flex items-center justify-center px-2.5 py-1.5 text-xs font-semibold text-zinc-300 bg-[#18181b] border border-zinc-700 rounded-lg shadow-sm">
      {children}
    </kbd>
  );
};
