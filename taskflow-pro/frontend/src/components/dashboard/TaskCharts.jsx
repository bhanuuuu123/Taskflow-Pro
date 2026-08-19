import { Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const PALETTE = ['#6366f1', '#10b981', '#f59e0b', '#ec4899', '#ef4444', '#0ea5e9', '#8b5cf6'];

const TaskCharts = ({ categoryStats = [], priorityStats = [] }) => {
  const categoryData = {
    labels: categoryStats.map((c) => c._id || 'Uncategorized'),
    datasets: [
      {
        data: categoryStats.map((c) => c.count),
        backgroundColor: PALETTE,
        borderWidth: 0,
      },
    ],
  };

  const priorityOrder = ['High', 'Medium', 'Low'];
  const priorityMap = Object.fromEntries(priorityStats.map((p) => [p._id, p.count]));

  const priorityData = {
    labels: priorityOrder,
    datasets: [
      {
        label: 'Tasks',
        data: priorityOrder.map((p) => priorityMap[p] || 0),
        backgroundColor: ['#ef4444', '#f59e0b', '#10b981'],
        borderRadius: 8,
      },
    ],
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="card p-5">
        <h3 className="font-semibold mb-4">Tasks by Category</h3>
        {categoryStats.length ? (
          <Doughnut data={categoryData} options={{ plugins: { legend: { position: 'bottom' } } }} />
        ) : (
          <p className="text-sm text-gray-400 text-center py-8">No task data yet</p>
        )}
      </div>
      <div className="card p-5">
        <h3 className="font-semibold mb-4">Tasks by Priority</h3>
        {priorityStats.length ? (
          <Bar
            data={priorityData}
            options={{
              plugins: { legend: { display: false } },
              scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
            }}
          />
        ) : (
          <p className="text-sm text-gray-400 text-center py-8">No task data yet</p>
        )}
      </div>
    </div>
  );
};

export default TaskCharts;
