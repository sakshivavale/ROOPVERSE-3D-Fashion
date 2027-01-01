import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, updateProfile, deleteAccount } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [preferredCategory, setPreferredCategory] = useState(
    user?.preferences?.preferredCategory || 'All'
  );
  const [reducedMotion, setReducedMotion] = useState(
    Boolean(user?.preferences?.reducedMotion)
  );
  const [status, setStatus] = useState({ type: '', message: '' });
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    setStatus({ type: '', message: '' });
    setSaving(true);

    try {
      await updateProfile({
        name,
        preferences: { preferredCategory, reducedMotion },
      });
      setStatus({ type: 'success', message: 'Profile updated successfully.' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete your account?')) {
      return;
    }
    try {
      await deleteAccount();
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    }
  };

  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-purple-900/40 bg-slate-900/70 p-6 shadow-xl">
      <h1 className="text-2xl font-bold text-white">Account & Preferences</h1>
      <p className="mt-1 text-sm text-slate-400">
        Signed in as <span className="text-pink-300">{user?.email}</span>
      </p>

      {status.message && (
        <div
          className={`mt-4 rounded-lg border px-3 py-2 text-sm ${
            status.type === 'success'
              ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
              : 'border-red-500/40 bg-red-500/10 text-red-300'
          }`}
        >
          {status.message}
        </div>
      )}

      <form onSubmit={handleSave} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-300">
            Display Name
          </label>
          <input
            type="text"
            required
            minLength={2}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-pink-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300">
            Preferred Collection
          </label>
          <select
            value={preferredCategory}
            onChange={(e) => setPreferredCategory(e.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-white focus:border-pink-500 focus:outline-none"
          >
            <option value="All">All Collections</option>
            <option value="Women">Women</option>
            <option value="Men">Men</option>
            <option value="Kids">Kids</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            checked={reducedMotion}
            onChange={(e) => setReducedMotion(e.target.checked)}
            className="h-4 w-4 rounded border-slate-700 bg-slate-950 text-pink-500"
          />
          Enable reduced motion in 3D showroom
        </label>

        <div className="flex items-center justify-between pt-2">
          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 px-5 py-2 font-medium text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>

          <button
            type="button"
            onClick={handleDelete}
            className="rounded-lg border border-red-500/40 px-4 py-2 text-sm text-red-300 transition hover:bg-red-500/10"
          >
            Delete Account
          </button>
        </div>
      </form>
    </div>
  );
}
