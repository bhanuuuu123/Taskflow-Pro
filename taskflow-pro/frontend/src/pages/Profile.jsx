import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FiCamera } from 'react-icons/fi';
import Spinner from '../components/common/Spinner';
import * as userService from '../services/userService';
import { useAuth } from '../hooks/useAuth';
import { formatDate } from '../utils/dateUtils';

const Profile = () => {
  const { user, updateUserLocal } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    userService
      .getProfile()
      .then((res) => {
        setProfile(res.data);
        setName(res.data.name);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const formData = new FormData();
    formData.append('profileImage', file);
    try {
      const res = await userService.updateProfile(formData, true);
      setProfile((p) => ({ ...p, profileImage: res.data.profileImage }));
      updateUserLocal({ profileImage: res.data.profileImage });
      toast.success('Profile picture updated');
    } catch (err) {
      toast.error('Failed to upload image');
    }
  };

  const handleSaveName = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await userService.updateProfile({ name });
      updateUserLocal({ name: res.data.name });
      toast.success('Profile updated');
    } catch (err) {
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !profile) return <Spinner size="lg" />;

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-bold">Profile</h1>

      <div className="card p-6 flex items-center gap-5">
        <div className="relative">
          <div className="h-20 w-20 rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 flex items-center justify-center text-2xl font-bold overflow-hidden">
            {profile.profileImage ? (
              <img src={profile.profileImage} alt={profile.name} className="h-full w-full object-cover" />
            ) : (
              profile.name?.charAt(0)?.toUpperCase()
            )}
          </div>
          <label className="absolute -bottom-1 -right-1 bg-primary-600 text-white p-1.5 rounded-full cursor-pointer">
            <FiCamera className="h-3.5 w-3.5" />
            <input type="file" accept="image/*" className="hidden" onChange={handleImageChange} />
          </label>
        </div>
        <div>
          <h2 className="text-lg font-semibold">{profile.name}</h2>
          <p className="text-sm text-gray-500">{profile.email}</p>
          <p className="text-xs text-gray-400 mt-1">Joined {formatDate(profile.joinedDate)}</p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold">{profile.totalTasks}</p>
          <p className="text-xs text-gray-500 mt-1">Total Tasks</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold">{profile.completedTasks}</p>
          <p className="text-xs text-gray-500 mt-1">Completed</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold">{profile.productivityScore}%</p>
          <p className="text-xs text-gray-500 mt-1">Productivity Score</p>
        </div>
      </div>

      <form onSubmit={handleSaveName} className="card p-6 space-y-4">
        <h3 className="font-semibold">Edit Details</h3>
        <div>
          <label className="text-sm font-medium mb-1 block">Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </form>
    </div>
  );
};

export default Profile;
