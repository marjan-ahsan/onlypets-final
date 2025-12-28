import React from 'react';
import { Sun, Moon } from 'lucide-react';

interface AdminHeaderProps {
  isDarkMode: boolean;
  setIsDarkMode: (isDark: boolean) => void;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ isDarkMode, setIsDarkMode }) => {
  return (
    <header className="bg-white dark:bg-slate-800/50 p-4 border-b border-slate-200 dark:border-slate-700 flex justify-end items-center">
        <div className="flex items-center gap-4">
            <button onClick={() => setIsDarkMode(!isDarkMode)} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="flex items-center gap-3">
                <img src="https://picsum.photos/seed/admin/40/40" alt="Admin" className="w-9 h-9 rounded-full" />
                <div>
                    <p className="text-sm font-semibold">Admin User</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Guest</p>
                </div>
            </div>
        </div>
    </header>
  );
};

export default AdminHeader;
