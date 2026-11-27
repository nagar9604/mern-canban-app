import { useState, useEffect } from 'react';
import { DragDropContext } from '@hello-pangea/dnd';
import API from '../../services/api';
import { useSocket } from '../../context/SocketContext';
import Column from './Column';
import CreateTaskModal from '../Modals/CreateTaskModal';
import InviteMemberModal from '../Modals/InviteMemberModal';

const COLUMNS = {
  TODO: 'To Do',
  IN_PROGRESS: 'In Progress',
  DONE: 'Done'
};

const Board = ({ workspaceId }) => {
  const [tasks, setTasks] = useState([]);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const socket = useSocket();

  // Workspace ke tasks fetch karne ke liye
  useEffect(() => {
    if (!workspaceId) return;

    const getTasks = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/tasks/workspace/${workspaceId}`);
        setTasks(res.data);
      } catch (err) {
        console.error('Tasks fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    getTasks();
  }, [workspaceId]);

  // Real-time Socket updates
  useEffect(() => {
    if (!socket || !workspaceId) return;

    socket.emit('join_workspace', workspaceId);

    socket.on('task_created', (newTask) => {
      setTasks((prev) => [...prev, newTask]);
    });

    socket.on('task_updated', (updatedTask) => {
      setTasks((prev) =>
        prev.map((t) => (t._id === updatedTask._id ? updatedTask : t))
      );
    });

    socket.on('task_deleted', (deletedId) => {
      setTasks((prev) => prev.filter((t) => t._id !== deletedId));
    });

    return () => {
      socket.off('task_created');
      socket.off('task_updated');
      socket.off('task_deleted');
    };
  }, [socket, workspaceId]);

  // Drag and Drop handle karne ke liye
  const onDragEnd = async (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;
    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    const newStatus = destination.droppableId;

    // UI ko turant update karo
    setTasks((prev) =>
      prev.map((t) => (t._id === draggableId ? { ...t, status: newStatus } : t))
    );

    try {
      const res = await API.put(`/tasks/${draggableId}`, { status: newStatus });
      if (socket) {
        socket.emit('update_task', { workspaceId, task: res.data });
      }
    } catch (err) {
      console.error('Status update error:', err);
    }
  };

  // Naya task add hone par
  const handleTaskCreated = (newTask) => {
    setTasks((prev) => [...prev, newTask]);
    if (socket) {
      socket.emit('create_task', { workspaceId, task: newTask });
    }
  };

  // Task delete karne par
  const handleDeleteTask = async (taskId) => {
    try {
      await API.delete(`/tasks/${taskId}`);
      setTasks((prev) => prev.filter((t) => t._id !== taskId));
      if (socket) {
        socket.emit('delete_task', { workspaceId, taskId });
      }
    } catch (err) {
      console.error('Delete error:', err);
    }
  };

  if (loading) {
    return <p className="text-center p-4 text-gray-500">Loading...</p>;
  }

  return (
    <div>
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-gray-800">Kanban Board</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowInviteModal(true)}
            className="border border-indigo-600 text-indigo-600 text-sm px-3 py-2 rounded hover:bg-indigo-50"
          >
            + Invite Member
          </button>
          <button
            onClick={() => setShowTaskModal(true)}
            className="bg-indigo-600 text-white text-sm px-4 py-2 rounded hover:bg-indigo-700"
          >
            + New Task
          </button>
        </div>
      </div>

      {/* Kanban Columns */}
      <DragDropContext onDragEnd={onDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(COLUMNS).map(([id, title]) => (
            <Column
              key={id}
              columnId={id}
              title={title}
              tasks={tasks.filter((t) => t.status === id)}
              onDeleteTask={handleDeleteTask}
            />
          ))}
        </div>
      </DragDropContext>

      {/* Modals */}
      {showTaskModal && (
        <CreateTaskModal
          workspaceId={workspaceId}
          onClose={() => setShowTaskModal(false)}
          onTaskCreated={handleTaskCreated}
        />
      )}

      {showInviteModal && (
        <InviteMemberModal
          workspaceId={workspaceId}
          onClose={() => setShowInviteModal(false)}
        />
      )}
    </div>
  );
};

export default Board;