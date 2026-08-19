import { NavLink } from 'react-router-dom';
import {
  FiGrid,
  FiList,
  FiCalendar,
  FiTrello,
  FiBarChart2,
  FiUser,
  FiSettings,
  FiPlusCircle,
} from 'react-icons/fi';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/tasks', label: 'Task List', icon: FiList },
  { to: '/tasks/new', label: 'Add Task', icon: FiPlusCircle },
  { to: '/calendar', label: 'Calendar', icon: FiCalendar },
  { to: '/kanban', label: 'Kanban Board', icon: FiTrello },
  { to: '/reports', label: 'Reports', icon: FiBarChart2 },
  { to: '/profile', label: 'Profile', icon: FiUser },
  { to: '/settings', label: 'Settings', icon: FiSettings },
];

const Sidebar = ({ open, onClose }) => {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-64 bg-white dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 z-40 transform transition-transform duration-200 lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="px-6 py-5 flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold">
            T
          </div>
          <span className="font-bold text-lg">TaskFlow Pro</span>
        </div>
        <nav className="px-3 mt-2 space-y-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/tasks'}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
