import { useEffect, useState } from 'react';
import TaskCharts from '../components/dashboard/TaskCharts';
import StatCard from '../components/dashboard/StatCard';
import Spinner from '../components/common/Spinner';
import * as reportService from '../services/reportService';
import { FiCheckSquare, FiTrendingUp, FiList } from 'react-icons/fi';

const Reports = () => {
  const [period, setPeriod] = useState('weekly');
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    reportService
      .fetchReport(period)
      .then((res) => setReport(res.data))
      .finally(() => setLoading(false));
  }, [period]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-2xl font-bold">Reports</h1>
        <div className="flex bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
          {['weekly', 'monthly'].map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-colors ${
                period === p ? 'bg-white dark:bg-gray-900 shadow-sm' : 'text-gray-500'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {loading || !report ? (
        <Spinner size="lg" />
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard label="Tasks in Period" value={report.totalInRange} icon={<FiList />} accent="primary" />
            <StatCard label="Completed" value={report.completedInRange} icon={<FiCheckSquare />} accent="emerald" />
            <StatCard label="Completion Rate" value={`${report.completionPercentage}%`} icon={<FiTrendingUp />} accent="blue" />
          </div>
          <TaskCharts categoryStats={report.categoryStats} priorityStats={report.priorityStats} />
        </>
      )}
    </div>
  );
};

export default Reports;
