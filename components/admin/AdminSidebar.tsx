import React from 'react';
import { LayoutDashboard, PawPrint, ClipboardList, LogOut } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

interface AdminSidebarProps {
  setActivePage?: (page: string) => void; // Keeping for compatibility if needed, but optional
}

const NavItem: React.FC<{ icon: React.ReactNode, label: string, to: string, onClick?: () => void }> = ({ icon, label, to, onClick }) => (
  <li>
    <NavLink
      to={to}
      onClick={onClick}
      className={({ isActive }) => `flex items-center w-full p-3 rounded-lg transition-colors duration-200 ${isActive
        ? 'bg-indigo-600 text-white shadow-lg'
        : 'text-slate-400 hover:bg-slate-700 hover:text-white'
        }`}
    >
      {icon}
      <span className="ml-3 font-medium">{label}</span>
    </NavLink>
  </li>
);

const AdminSidebar: React.FC<AdminSidebarProps> = ({ setActivePage }) => {
  return (
    <aside className="w-64 flex-shrink-0 bg-slate-800 p-4 flex flex-col">
      <div className="flex items-center gap-2 p-3 mb-8">
        <PawPrint className="text-indigo-400 h-8 w-8" />
        <span className="text-xl font-bold text-white">OnlyPets Admin</span>
      </div>
      <nav className="flex-1">
        <ul className="space-y-2">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" to="/admin/overview" />
          <NavItem icon={<PawPrint size={20} />} label="Pet Listings" to="/admin/pets" />
          <NavItem icon={<ClipboardList size={20} />} label="Adoption Requests" to="/admin/requests" />
        </ul>
      </nav>
      <div>
        <Link
          to="/"
          className="flex items-center p-3 rounded-lg text-slate-400 hover:bg-slate-700 hover:text-white"
        >
          <LogOut size={20} />
          <span className="ml-3 font-medium">Exit Admin</span>
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
