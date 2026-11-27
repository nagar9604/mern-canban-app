import { Droppable } from '@hello-pangea/dnd';
import TaskCard from './TaskCard';

const Column = ({ columnId, title, tasks, onDeleteTask }) => {
  return (
    <div className="bg-gray-100 p-4 rounded-lg border">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-bold text-gray-700">{title}</h3>
        <span className="text-xs bg-gray-200 px-2 py-1 rounded-full">
          {tasks.length}
        </span>
      </div>

      <Droppable droppableId={columnId}>
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="min-h-[150px]"
          >
            {tasks.map((task, index) => (
              <TaskCard
                key={task._id}
                task={task}
                index={index}
                onDelete={onDeleteTask}
              />
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
};

export default Column;