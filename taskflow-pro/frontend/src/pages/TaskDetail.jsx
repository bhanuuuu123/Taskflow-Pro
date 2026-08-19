import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { FiEdit2, FiTrash2, FiArrowLeft } from 'react-icons/fi';
import PriorityBadge from '../components/common/PriorityBadge';
import StatusBadge from '../components/common/StatusBadge';
import Spinner from '../components/common/Spinner';
import { formatDate } from '../utils/dateUtils';
import * as taskService from '../services/taskService';

const TaskDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService
      .fetchTask(id)
      .then((res) => setTask(res.data))
      .catch(() => toast.error('Task not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm('Delete this task?')) return;
    await taskService.deleteTask(id);
    toast.success('Task deleted');
    navigate('/tasks');
  };

  if (loading) return <Spinner size="lg" />;
  if (!task) return null;

  return (
    <div className="max-w-2xl space-y-4">
      <Link to="/tasks" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600">
        <FiArrowLeft /> Back to tasks
      </Link>

      <div className="card p-6">
        <div className="flex items-start justify-between gap-3">
          <h1 className="text-xl font-bold">{task.title}</h1>
          <div className="flex gap-2 shrink-0">
            <Link to={`/tasks/${task._id}/edit`} className="btn-secondary flex items-center gap-1">
              <FiEdit2 className="h-4 w-4" /> Edit
            </Link>
            <button onClick={handleDelete} className="p-2 rounded-xl bg-red-50 text-red-500 hover:bg-red-100">
              <FiTrash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {task.description && <p className="text-gray-600 dark:text-gray-300 mt-3">{task.description}</p>}

        <div className="flex flex-wrap gap-2 mt-4">
          <PriorityBadge priority={task.priority} />
          <StatusBadge status={task.status} />
          <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 dark:bg-gray-800">{task.category}</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
          <div>
            <p className="text-gray-400">Due Date</p>
            <p className="font-medium">{formatDate(task.dueDate)}</p>
          </div>
          <div>
            <p className="text-gray-400">Created</p>
            <p className="font-medium">{formatDate(task.createdAt)}</p>
          </div>
          <div>
            <p className="text-gray-400">Last Updated</p>
            <p className="font-medium">{formatDate(task.updatedAt)}</p>
          </div>
          {task.completedAt && (
            <div>
              <p className="text-gray-400">Completed On</p>
              <p className="font-medium">{formatDate(task.completedAt)}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetail;
