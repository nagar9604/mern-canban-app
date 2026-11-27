import { useState, useEffect } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Board from '../components/Kanban/Board';
import AnalyticsView from './AnalyticsView';
import WorkspaceView from './WorkspaceView';

const Dashboard = () => {
  const [workspaces, setWorkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [activeTab, setActiveTab] = useState('board');
  const [loading, setLoading] = useState(true);

  // User ke saare workspaces fetch karne ke liye
  const fetchWorkspaces = async () => {
    try {
      setLoading(true);
      const res = await API.get('/workspaces');
      setWorkspaces(res.data);

      // Agar pehle se koi workspace select nahi hai toh first select karo
      if (res.data.length > 0 && !selectedWorkspace) {
        setSelectedWorkspace(res.data[0]);
      }
    } catch (err) {
      console.error('Workspaces fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  // Naya workspace banne par list update karo
  const handleWorkspaceCreated = (newWorkspace) => {
    setWorkspaces((prev) => [...prev, newWorkspace]);
    setSelectedWorkspace(newWorkspace);
    setActiveTab('board');
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Top Navbar */}
      <Navbar />

      <div className="flex flex-1">
        {/* Left Sidebar */}
        <Sidebar
          workspaces={workspaces}
          selectedWorkspace={selectedWorkspace}
          onSelectWorkspace={(ws) => {
            setSelectedWorkspace(ws);
            setActiveTab('board');
          }}
          onWorkspaceCreated={handleWorkspaceCreated}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-6">
          {loading ? (
            <p className="text-gray-500">Loading workspaces...</p>
          ) : !selectedWorkspace ? (
            <div className="bg-white p-8 rounded-lg border text-center max-w-md mx-auto mt-10">
              <h3 className="text-lg font-bold text-gray-800 mb-2">No Workspace Found</h3>
              <p className="text-sm text-gray-500">
                 Create your first workspace from the Sidebar.
              </p>
            </div>
          ) : (
            <div>
              {/* View Switcher Tabs */}
              <div className="flex gap-6 border-b mb-6">
                <button
                  onClick={() => setActiveTab('board')}
                  className={`pb-2 text-sm font-semibold ${
                    activeTab === 'board'
                      ? 'border-b-2 border-indigo-600 text-indigo-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Kanban Board
                </button>

                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`pb-2 text-sm font-semibold ${
                    activeTab === 'analytics'
                      ? 'border-b-2 border-indigo-600 text-indigo-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Analytics
                </button>

                <button
                  onClick={() => setActiveTab('settings')}
                  className={`pb-2 text-sm font-semibold ${
                    activeTab === 'settings'
                      ? 'border-b-2 border-indigo-600 text-indigo-600'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Team & Settings
                </button>
              </div>

              {/* Active View Render */}
              {activeTab === 'board' && <Board workspaceId={selectedWorkspace._id} />}
              {activeTab === 'analytics' && <AnalyticsView workspaceId={selectedWorkspace._id} />}
              {activeTab === 'settings' && <WorkspaceView workspaceId={selectedWorkspace._id} />}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;