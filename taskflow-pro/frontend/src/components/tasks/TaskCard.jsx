import { Link } from 'react-router-dom';
import { FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';
import PriorityBadge from '../common/PriorityBadge';
import StatusBadge from '../common/StatusBadge';
import { formatDate, isOverdue, isDueToday } from '../../utils/dateUtils';

const TaskCard = ({ task, onDelete, onStatusChange }) => {
  const overdue = isOverdue(task);
  const dueToday = isDueToday(task);

  return (
    <div className="card p-4 hover:shadow-lg transition-shadow duration-150 fade-in">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link to={`/tasks/${task._id}`} className="font-semibold hover:text-primary-600 line-clamp-1">
            {task.title}
          </Link>
          {task.description && (
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <Link
            to={`/tasks/${task._id}/edit`}
            className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500"
          >
            <FiEdit2 className="h-4 w-4" />
          </Link>
          <button
            onClick={() => onDelete(task._id)}
            className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500"
          >
            <FiTrash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2 mt-3">
        <PriorityBadge priority={task.priority} />
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className={`text-xs font-medium rounded-full px-2.5 py-1 border-0 cursor-pointer bg-transparent`}
        >
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
          {task.category}
        </span>
      </div>

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100 dark:border-gray-800">
        <div
          className={`flex items-center gap-1 text-xs ${
            overdue ? 'text-red-500 font-medium' : dueToday ? 'text-amber-500 font-medium' : 'text-gray-500'
          }`}
        >
          <FiClock className="h-3.5 w-3.5" />
          {overdue ? 'Overdue: ' : dueToday ? 'Due today: ' : ''}
          {formatDate(task.dueDate)}
        </div>
        <StatusBadge status={task.status} />
      </div>
    </div>
  );
};

export default TaskCard;
