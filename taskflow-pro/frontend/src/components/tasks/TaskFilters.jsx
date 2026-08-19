import { FiSearch } from 'react-icons/fi';
import { PRIORITIES, STATUSES } from '../../utils/constants';

const TaskFilters = ({ filters, onChange, categories = [] }) => {
  const handle = (key) => (e) => onChange({ ...filters, [key]: e.target.value });

  return (
    <div className="card p-4 flex flex-col lg:flex-row gap-3 lg:items-center">
      <div className="relative flex-1">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4" />
        <input
          value={filters.search}
          onChange={handle('search')}
          placeholder="Search by title, description, or category..."
          className="input-field pl-9"
        />
      </div>

      <select value={filters.status} onChange={handle('status')} className="input-field lg:w-40">
        <option value="">All Status</option>
        {STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select value={filters.priority} onChange={handle('priority')} className="input-field lg:w-40">
        <option value="">All Priority</option>
        {PRIORITIES.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>

      <select value={filters.category} onChange={handle('category')} className="input-field lg:w-40">
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c._id || c} value={c.name || c}>
            {c.name || c}
          </option>
        ))}
      </select>

      <select value={filters.sortBy} onChange={handle('sortBy')} className="input-field lg:w-44">
        <option value="recent">Sort: Recently Added</option>
        <option value="dueDate">Sort: Due Date</option>
        <option value="priority">Sort: Priority</option>
      </select>
    </div>
  );
};

export default TaskFilters;
