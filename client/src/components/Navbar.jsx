import { useAuth } from '../context/AuthContext';
import { User, Bell } from 'lucide-react';

const Navbar = ({ activeWorkspace }) => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
      <div>
        <h1 className="text-lg font-bold text-slate-800">
          {activeWorkspace ? activeWorkspace.name : 'Select Workspace'}
        </h1>
        {activeWorkspace?.description && (
          <p className="text-xs text-slate-500">{activeWorkspace.description}</p>
        )}
      </div>

      <div className="flex items-center gap-4">
        <button className="p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition">
          <Bell size={18} />
        </button>
        <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
          <div className="w-9 h-9 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center font-bold text-sm border border-indigo-200">
            {user?.name?.charAt(0).toUpperCase() || <User size={18} />}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">{user?.name}</p>
            <p className="text-xs text-slate-500 capitalize">{user?.role || 'Member'}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;