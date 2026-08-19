import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { toast } from 'react-toastify';
import PriorityBadge from '../common/PriorityBadge';
import { formatDate } from '../../utils/dateUtils';
import * as taskService from '../../services/taskService';

const COLUMNS = ['To Do', 'In Progress', 'Completed'];

const COLUMN_STYLES = {
  'To Do': 'border-t-4 border-gray-400',
  'In Progress': 'border-t-4 border-blue-500',
  Completed: 'border-t-4 border-emerald-500',
};

const KanbanBoard = ({ tasks, setTasks }) => {
  const grouped = COLUMNS.reduce((acc, col) => {
    acc[col] = tasks.filter((t) => t.status === col);
    return acc;
  }, {});

  const handleDragEnd = async (result) => {
    const { source, destination, draggableId } = result;
    if (!destination) return;
    if (source.droppableId === destination.droppableId && source.index === destination.index) return;

    const newStatus = destination.droppableId;
    const previousTasks = tasks;

    setTasks((prev) =>
      prev.map((t) => (t._id === draggableId ? { ...t, status: newStatus } : t))
    );

    try {
      await taskService.updateTask(draggableId, { status: newStatus });
    } catch (err) {
      setTasks(previousTasks);
      toast.error('Failed to update task status');
    }
  };

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {COLUMNS.map((col) => (
          <Droppable droppableId={col} key={col}>
            {(provided, snapshot) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className={`card p-3 min-h-[300px] ${COLUMN_STYLES[col]} ${
                  snapshot.isDraggingOver ? 'bg-primary-50/50 dark:bg-primary-900/10' : ''
                }`}
              >
                <div className="flex items-center justify-between px-2 py-1 mb-2">
                  <h3 className="font-semibold text-sm">{col}</h3>
                  <span className="text-xs bg-gray-100 dark:bg-gray-800 rounded-full px-2 py-0.5">
                    {grouped[col].length}
                  </span>
                </div>
                <div className="space-y-2">
                  {grouped[col].map((task, index) => (
                    <Draggable draggableId={task._id} index={index} key={task._id}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className={`p-3 rounded-xl bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 shadow-sm ${
                            snapshot.isDragging ? 'shadow-lg ring-2 ring-primary-300' : ''
                          }`}
                        >
                          <p className="font-medium text-sm line-clamp-2">{task.title}</p>
                          <div className="flex items-center justify-between mt-2">
                            <PriorityBadge priority={task.priority} />
                            <span className="text-xs text-gray-400">{formatDate(task.dueDate)}</span>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              </div>
            )}
          </Droppable>
        ))}
      </div>
    </DragDropContext>
  );
};

export default KanbanBoard;
