import { Draggable } from '@hello-pangea/dnd';

const TaskCard = ({ task, index, onDelete }) => {
  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="bg-white p-3 rounded border shadow-sm mb-2"
        >
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-medium px-2 py-0.5 bg-gray-100 rounded">
              {task.priority || 'Medium'}
            </span>
            <button
              onClick={() => onDelete(task._id)}
              className="text-xs text-red-500 hover:underline"
            >
              Delete
            </button>
          </div>

          <h4 className="font-semibold text-sm text-gray-800">{task.title}</h4>
          
          {task.description && (
            <p className="text-xs text-gray-500 mt-1">{task.description}</p>
          )}
        </div>
      )}
    </Draggable>
  );
};

export default TaskCard;