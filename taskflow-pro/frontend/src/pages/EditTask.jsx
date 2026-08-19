import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import TaskForm from '../components/tasks/TaskForm';
import Spinner from '../components/common/Spinner';
import * as taskService from '../services/taskService';

const EditTask = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService
      .fetchTask(id)
      .then((res) => setTask(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner size="lg" />;

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Edit Task</h1>
      <TaskForm initialTask={task} taskId={id} />
    </div>
  );
};

export default EditTask;
