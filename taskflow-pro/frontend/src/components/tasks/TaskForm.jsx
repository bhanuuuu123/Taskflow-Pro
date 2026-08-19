import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { PRIORITIES, STATUSES } from '../../utils/constants';
import { toInputDate } from '../../utils/dateUtils';
import * as taskService from '../../services/taskService';
import * as categoryService from '../../services/categoryService';

const emptyTask = {
  title: '',
  description: '',
  category: 'Personal',
  priority: 'Medium',
  status: 'To Do',
  dueDate: '',
};

const TaskForm = ({ initialTask, taskId }) => {
  const navigate = useNavigate();
  const isEdit = Boolean(taskId);
  const [form, setForm] = useState(emptyTask);
  const [categories, setCategories] = useState([]);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    categoryService
      .fetchCategories()
      .then((res) => setCategories(res.data))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || '',
        description: initialTask.description || '',
        category: initialTask.category || 'Personal',
        priority: initialTask.priority || 'Medium',
        status: initialTask.status || 'To Do',
        dueDate: toInputDate(initialTask.dueDate),
      });
    }
  }, [initialTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.title.trim()) errs.title = 'Title is required';
    if (form.title.length > 150) errs.title = 'Title must be under 150 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      if (isEdit) {
        await taskService.updateTask(taskId, form);
        toast.success('Task updated successfully');
      } else {
        await taskService.createTask(form);
        toast.success('Task created successfully');
      }
      navigate('/tasks');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card p-6 max-w-2xl space-y-4">
      <div>
        <label className="text-sm font-medium mb-1 block">Title *</label>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          className="input-field"
          placeholder="e.g. Finish quarterly report"
        />
        {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="text-sm font-medium mb-1 block">Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          rows={4}
          className="input-field"
          placeholder="Add more details about this task..."
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="text-sm font-medium mb-1 block">Category</label>
          <select name="category" value={form.category} onChange={handleChange} className="input-field">
            {categories.length
              ? categories.map((c) => (
                  <option key={c._id} value={c.name}>
                    {c.name}
                  </option>
                ))
              : ['Work', 'Personal', 'College', 'Shopping', 'Health', 'Learning'].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">Priority</label>
          <select name="priority" value={form.priority} onChange={handleChange} className="input-field">
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">Status</label>
          <select name="status" value={form.status} onChange={handleChange} className="input-field">
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-sm font-medium mb-1 block">Due Date</label>
          <input
            type="date"
            name="dueDate"
            value={form.dueDate}
            onChange={handleChange}
            className="input-field"
          />
        </div>
      </div>

      <div className="flex gap-3 pt-2">
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : isEdit ? 'Update Task' : 'Create Task'}
        </button>
        <button type="button" onClick={() => navigate(-1)} className="btn-secondary">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
