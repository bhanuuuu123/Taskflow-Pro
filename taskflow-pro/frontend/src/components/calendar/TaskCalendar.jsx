import { useState, useMemo } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { Link } from 'react-router-dom';
import PriorityBadge from '../common/PriorityBadge';
import { formatDate } from '../../utils/dateUtils';

const sameDay = (a, b) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

const TaskCalendar = ({ tasks }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const tasksByDate = useMemo(() => {
    const map = {};
    tasks.forEach((t) => {
      if (!t.dueDate) return;
      const key = new Date(t.dueDate).toDateString();
      if (!map[key]) map[key] = [];
      map[key].push(t);
    });
    return map;
  }, [tasks]);

  const selectedTasks = tasksByDate[selectedDate.toDateString()] || [];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="card p-4 lg:col-span-2">
        <Calendar
          onChange={setSelectedDate}
          value={selectedDate}
          className="!w-full !border-0 !bg-transparent"
          tileContent={({ date, view }) => {
            if (view !== 'month') return null;
            const count = tasksByDate[date.toDateString()]?.length;
            if (!count) return null;
            return (
              <div className="flex justify-center mt-1">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-500" />
              </div>
            );
          }}
        />
      </div>

      <div className="card p-4">
        <h3 className="font-semibold mb-3">
          Tasks on {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
        </h3>
        {selectedTasks.length === 0 ? (
          <p className="text-sm text-gray-400">No tasks scheduled for this day.</p>
        ) : (
          <div className="space-y-2">
            {selectedTasks.map((t) => (
              <Link
                to={`/tasks/${t._id}`}
                key={t._id}
                className="block p-3 rounded-xl border border-gray-100 dark:border-gray-800 hover:border-primary-300"
              >
                <p className="font-medium text-sm">{t.title}</p>
                <div className="flex items-center justify-between mt-2">
                  <PriorityBadge priority={t.priority} />
                  <span className="text-xs text-gray-400">{formatDate(t.dueDate)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TaskCalendar;
