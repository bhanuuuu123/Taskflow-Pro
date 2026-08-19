import { useState } from 'react';
import { toast } from 'react-toastify';
import { useTheme } from '../hooks/useTheme';
import * as userService from '../services/userService';

const Settings = () => {
  const { theme, setTheme } = useTheme();
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    setSaving(true);
    try {
      await userService.updatePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Password updated successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <div className="card p-6">
        <h3 className="font-semibold mb-3">Appearance</h3>
        <p className="text-sm text-gray-500 mb-4">Choose how TaskFlow Pro looks to you. Your preference is saved automatically.</p>
        <div className="flex gap-3">
          <button
            onClick={() => setTheme('light')}
            className={`flex-1 rounded-xl border-2 p-4 text-sm font-medium ${theme === 'light' ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 dark:border-gray-700'}`}
          >
            ☀️ Light Mode
          </button>
          <button
            onClick={() => setTheme('dark')}
            className={`flex-1 rounded-xl border-2 p-4 text-sm font-medium ${theme === 'dark' ? 'border-primary-500 bg-primary-900/30 text-primary-300' : 'border-gray-200 dark:border-gray-700'}`}
          >
            🌙 Dark Mode
          </button>
        </div>
      </div>

      <form onSubmit={handlePasswordSubmit} className="card p-6 space-y-4">
        <h3 className="font-semibold">Change Password</h3>
        <input
          type="password"
          name="currentPassword"
          value={passwordForm.currentPassword}
          onChange={handleChange}
          placeholder="Current password"
          required
          className="input-field"
        />
        <input
          type="password"
          name="newPassword"
          value={passwordForm.newPassword}
          onChange={handleChange}
          placeholder="New password"
          required
          className="input-field"
        />
        <input
          type="password"
          name="confirmPassword"
          value={passwordForm.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm new password"
          required
          className="input-field"
        />
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Updating...' : 'Update Password'}
        </button>
      </form>
    </div>
  );
};

export default Settings;
