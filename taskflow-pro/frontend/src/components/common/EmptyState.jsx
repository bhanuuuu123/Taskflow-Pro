const EmptyState = ({ title, subtitle, icon }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center text-gray-500 dark:text-gray-400 fade-in">
    {icon && <div className="text-5xl mb-3">{icon}</div>}
    <p className="text-lg font-medium">{title}</p>
    {subtitle && <p className="text-sm mt-1">{subtitle}</p>}
  </div>
);

export default EmptyState;
