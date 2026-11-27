import { useState, useEffect } from 'react';
import API from '../services/api';
import { Plus, LayoutGrid, FolderPlus, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ activeWorkspace, setActiveWorkspace }) => {
  const [workspaces, setWorkspaces] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const { logout } = useAuth();

  const fetchWorkspaces = async () => {
    try {
      const res = await API.get('/workspaces');
      setWorkspaces(res.data);
      if (res.data.length > 0 && !activeWorkspace) {
        setActiveWorkspace(res.data[0]);
      }
    } catch (err) {
      console.error('Error fetching workspaces:', err);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const handleCreateWorkspace = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/workspaces', { name, description });
      setWorkspaces([...workspaces, res.data]);
      setActiveWorkspace(res.data);
      setName('');
      setDescription('');
      setShowModal(false);
    } catch (err) {
      console.error('Error creating workspace:', err);
    }
  };

  return (
    <div className="w-64 bg-slate-900 text-slate-200 flex flex-col h-screen border-r border-slate-800">
      {/* App Branding */}
      <div className="p-5 flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-2 font-bold text-lg text-white">
          <LayoutGrid className="text-indigo-400" size={24} />
          <span>TaskFlow</span>
        </div>
      </div>

      {/* Workspace List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
          <span>Workspaces</span>
          <button
            onClick={() => setShowModal(true)}
            className="p-1 hover:bg-slate-800 text-slate-300 hover:text-white rounded transition"
            title="Create Workspace"
          >
            <Plus size={16} />
          </button>
        </div>

        {workspaces.map((ws) => (
          <button
            key={ws._id}
            onClick={() => setActiveWorkspace(ws)}
            className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-2.5 ${
              activeWorkspace?._id === ws._id
                ? 'bg-indigo-600 text-white shadow'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-indigo-400"></span>
            <span className="truncate">{ws.name}</span>
          </button>
        ))}
      </div>

      {/* Logout Footer */}
      <div className="p-4 border-t border-slate-800">
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-slate-800 transition"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>

      {/* Modal: Create Workspace */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 text-slate-800">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <FolderPlus size={20} className="text-indigo-600" />
              Create New Workspace
            </h3>
            <form onSubmit={handleCreateWorkspace} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Workspace Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Engineering Team"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief description..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none resize-none"
                  rows="3"
                ></textarea>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold transition"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;