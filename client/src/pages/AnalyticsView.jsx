import { useState, useEffect } from 'react';
import API from '../services/api';
import ProductivityChart from '../components/Analytics/ProductivityChart';

const AnalyticsView = ({ workspaceId }) => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!workspaceId) return;

    const fetchTasks = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/tasks/workspace/${workspaceId}`);
        setTasks(res.data);
      } catch (err) {
        console.error('Analytics error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [workspaceId]);

  if (!workspaceId) {
    return <p className="p-6 text-gray-500">First select any workspace.</p>;
  }

  if (loading) {
    return <p className="p-6 text-gray-500">Loading analytics...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Workspace Analytics</h2>
      <ProductivityChart tasks={tasks} />
    </div>
  );
};

export default AnalyticsView;