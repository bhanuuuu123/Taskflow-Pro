import { Link } from 'react-router-dom';
import { FiCheckCircle, FiCalendar, FiTrello, FiBarChart2, FiBell, FiMoon } from 'react-icons/fi';

const features = [
  { icon: FiCheckCircle, title: 'Smart Task Tracking', desc: 'Create, organize, and prioritize tasks with categories, priorities and due dates.' },
  { icon: FiTrello, title: 'Kanban Board', desc: 'Drag and drop tasks between To Do, In Progress, and Completed.' },
  { icon: FiCalendar, title: 'Calendar View', desc: 'See every deadline laid out on a monthly calendar.' },
  { icon: FiBarChart2, title: 'Insightful Reports', desc: 'Weekly and monthly analytics with charts on completion and productivity.' },
  { icon: FiBell, title: 'Email & Browser Reminders', desc: 'Never miss a deadline with automated reminders.' },
  { icon: FiMoon, title: 'Light & Dark Mode', desc: 'A polished interface that adapts to your preference.' },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white dark:from-gray-950 dark:to-gray-900">
      <header className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold">T</div>
          <span className="font-bold text-lg">TaskFlow Pro</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login" className="btn-secondary">Log In</Link>
          <Link to="/register" className="btn-primary">Get Started</Link>
        </div>
      </header>

      <section className="max-w-4xl mx-auto text-center px-6 py-20">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Manage your tasks, <span className="text-primary-600">smarter.</span>
        </h1>
        <p className="mt-5 text-lg text-gray-600 dark:text-gray-300">
          TaskFlow Pro brings your dashboard, calendar, Kanban board, and analytics
          together in one clean, fast workspace built for getting things done.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <Link to="/register" className="btn-primary text-base px-6 py-3">Start for Free</Link>
          <Link to="/login" className="btn-secondary text-base px-6 py-3">I already have an account</Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="card p-6">
            <div className="h-11 w-11 rounded-2xl bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-300 flex items-center justify-center mb-4">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="font-semibold mb-1">{title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{desc}</p>
          </div>
        ))}
      </section>

      <footer className="text-center text-sm text-gray-400 pb-10">
        © {new Date().getFullYear()} TaskFlow Pro. All rights reserved.
      </footer>
    </div>
  );
};

export default LandingPage;
