import { useState, useEffect } from 'react';
import API from '../services/api';
import InviteMemberModal from '../components/Modals/InviteMemberModal';

const WorkspaceView = ({ workspaceId }) => {
  const [workspace, setWorkspace] = useState(null);
  const [showInvite, setShowInvite] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchWorkspace = async () => {
    if (!workspaceId) return;
    try {
      setLoading(true);
      const res = await API.get(`/workspaces/${workspaceId}`);
      setWorkspace(res.data);
    } catch (err) {
      console.error('Workspace fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspace();
  }, [workspaceId]);

  const handleRemoveMember = async (memberId) => {
    if (!window.confirm('Kya aap is member ko remove karna chahte hain?')) return;
    try {
      await API.delete(`/workspaces/${workspaceId}/members/${memberId}`);
      fetchWorkspace();
    } catch (err) {
      alert(err.response?.data?.message || 'Member remove nahi ho paya');
    }
  };

  if (!workspaceId) return <p className="p-6 text-gray-500">Pehle koi workspace select karein.</p>;
  if (loading) return <p className="p-6 text-gray-500">Loading workspace...</p>;
  if (!workspace) return <p className="p-6 text-red-500">Workspace nahi mila.</p>;

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-6">
      {/* Workspace Info */}
      <div className="bg-white p-6 rounded-lg border shadow-sm flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-gray-800">{workspace.name}</h2>
          <p className="text-sm text-gray-500 mt-1">
            {workspace.description || 'Team Collaboration Workspace'}
          </p>
        </div>

        <button
          onClick={() => setShowInvite(true)}
          className="bg-indigo-600 text-white text-sm px-4 py-2 rounded hover:bg-indigo-700"
        >
          + Invite Member
        </button>
      </div>

      {/* Members List */}
      <div className="bg-white p-6 rounded-lg border shadow-sm">
        <h3 className="font-bold text-gray-800 mb-4">
          Team Members ({workspace.members?.length || 0})
        </h3>

        <div className="divide-y">
          {workspace.members?.map((item) => {
            const member = item.user || item;
            return (
              <div key={member._id} className="py-3 flex justify-between items-center">
                <div>
                  <p className="text-sm font-semibold text-gray-800">{member.name}</p>
                  <p className="text-xs text-gray-500">{member.email}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs bg-gray-100 px-2.5 py-1 rounded font-medium text-gray-700">
                    {item.role || 'Member'}
                  </span>
                  {item.role !== 'Admin' && (
                    <button
                      onClick={() => handleRemoveMember(member._id)}
                      className="text-xs text-red-500 hover:underline"
                    >
                      Remove
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showInvite && (
        <InviteMemberModal
          workspaceId={workspaceId}
          onClose={() => setShowInvite(false)}
          onMemberAdded={fetchWorkspace}
        />
      )}
    </div>
  );
};

export default WorkspaceView;