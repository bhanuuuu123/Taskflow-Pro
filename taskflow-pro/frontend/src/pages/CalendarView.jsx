import { useEffect, useState } from 'react';
import TaskCalendar from '../components/calendar/TaskCalendar';
import Spinner from '../components/common/Spinner';
import * as taskService from '../services/taskService';

const CalendarView = () => {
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
      <h1 className="text-2xl font-bold">Calendar</h1>
      {loading ? <Spinner size="lg" /> : <TaskCalendar tasks={tasks} />}
    </div>
  );
};

export default CalendarView;
