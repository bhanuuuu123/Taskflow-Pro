export const formatDate = (date) => {
  if (!date) return 'No due date';
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
};

export const isOverdue = (task) => {
  if (!task.dueDate || task.status === 'Completed') return false;
  return new Date(task.dueDate) < new Date(new Date().setHours(0, 0, 0, 0));
};

export const isDueToday = (task) => {
  if (!task.dueDate) return false;
  const due = new Date(task.dueDate);
  const today = new Date();
  return (
    due.getFullYear() === today.getFullYear() &&
    due.getMonth() === today.getMonth() &&
    due.getDate() === today.getDate()
  );
};

export const toInputDate = (date) => {
  if (!date) return '';
  const d = new Date(date);
  const offset = d.getTimezoneOffset();
  const localDate = new Date(d.getTime() - offset * 60 * 1000);
  return localDate.toISOString().split('T')[0];
};
