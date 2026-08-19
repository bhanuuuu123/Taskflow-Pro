import { useEffect, useState } from 'react';
import KanbanBoard from '../components/kanban/KanbanBoard';
import Spinner from '../components/common/Spinner';
import * as taskService from '../services/taskService';

const KanbanView = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    taskService
      .fetchTasks({ limit: 200 })
      .then((res) => setTasks(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold">Kanban Board</h1>
      {loading ? <Spinner size="lg" /> : <KanbanBoard tasks={tasks} setTasks={setTasks} />}
    </div>
  );
};

export default KanbanView;
