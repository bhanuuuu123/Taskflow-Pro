import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiCheckSquare, FiClock, FiAlertTriangle, FiCalendar, FiTrendingUp, FiPlusCircle } from 'react-icons/fi';
import StatCard from '../components/dashboard/StatCard';
import TaskCharts from '../components/dashboard/TaskCharts';
import Spinner from '../components/common/Spinner';
import * as taskService from '../services/taskService';
import { useAuth } from '../hooks/useAuth';
import { useNotifications } from '../hooks/useNotifications';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { notify } = useNotifications();

  useEffect(() => {
    taskService
      .fetchDashboardStats()
      .then((res) => {
        setStats(res.data);
        if (res.data.overdue > 0) {
          notify('TaskFlow Pro', { body: `You have ${res.data.overdue} overdue task(s).` });
        }
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (loading) return <Spinner size="lg" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">Here's what's happening with your tasks.</p>
        </div>
        <Link to="/tasks/new" className="btn-primary flex items-center gap-2">
          <FiPlusCircle /> New Task
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Tasks" value={stats.total} icon={<FiCheckSquare />} accent="primary" />
        <StatCard label="Pending" value={stats.pending} icon={<FiClock />} accent="blue" />
        <StatCard label="Completed" value={stats.completed} icon={<FiCheckSquare />} accent="emerald" />
        <StatCard label="Overdue" value={stats.overdue} icon={<FiAlertTriangle />} accent="red" />
        <StatCard label="Due Today" value={stats.dueToday} icon={<FiCalendar />} accent="amber" />
        <StatCard label="Completed This Week" value={stats.weeklyCompleted} icon={<FiTrendingUp />} accent="primary" />
        <StatCard label="Completion Rate" value={`${stats.completionPercentage}%`} icon={<FiCheckSquare />} accent="emerald" />
        <StatCard label="Productivity Score" value={stats.productivityScore} icon={<FiTrendingUp />} accent="blue" />
      </div>

      <TaskCharts categoryStats={stats.categoryStats} priorityStats={stats.priorityStats} />
    </div>
  );
};

export default Dashboard;
