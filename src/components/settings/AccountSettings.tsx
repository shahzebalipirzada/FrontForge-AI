import React from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { User, Mail, Shield, Zap, Sparkles, Upload } from 'lucide-react';

export const AccountSettings: React.FC = () => {
  const { draftSettings, updateProfile, addToast } = useSettingsStore();
  const { profile } = draftSettings;

  const usagePercent = Math.round((profile.monthlyTokensUsed / profile.monthlyTokensLimit) * 100);

  const handleAvatarChange = () => {
    addToast({
      title: 'Avatar Updated',
      message: 'Profile picture preview uploaded successfully.',
      type: 'info',
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <User className="w-5 h-5 text-accent" />
          Account & Profile
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Manage your personal details, subscription plan, and AI usage quotas.
        </p>
      </div>

      {/* Profile Card */}
      <div className="glass-card rounded-2xl p-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-6 pb-6 border-b border-slate-800/80">
          <div className="relative group">
            <img
              src={profile.avatarUrl}
              alt={profile.name}
              className="w-20 h-20 rounded-2xl object-cover ring-2 ring-indigo-500/30 group-hover:ring-indigo-500/70 transition-all shadow-lg"
            />
            <button
              onClick={handleAvatarChange}
              className="absolute inset-0 bg-slate-950/60 rounded-2xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white"
              title="Upload Avatar"
            >
              <Upload className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h3 className="text-lg font-semibold text-slate-100">{profile.name}</h3>
              <span className="px-2.5 py-0.5 text-xs font-semibold rounded-full bg-accent/15 text-accent border border-accent/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {profile.plan}
              </span>
            </div>
            <p className="text-sm text-slate-400">{profile.email}</p>
            <p className="text-xs text-slate-500 font-medium">{profile.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Display Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={profile.name}
                onChange={(e) => updateProfile({ name: e.target.value })}
                className="w-full bg-slate-900/80 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 transition-all outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={profile.email}
                onChange={(e) => updateProfile({ email: e.target.value })}
                className="w-full bg-slate-900/80 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 transition-all outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 uppercase tracking-wider mb-2">
              Team Role
            </label>
            <div className="relative">
              <Shield className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={profile.role}
                onChange={(e) => updateProfile({ role: e.target.value })}
                className="w-full bg-slate-900/80 border border-slate-800 focus:border-indigo-500/80 focus:ring-1 focus:ring-indigo-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-slate-200 placeholder-slate-500 transition-all outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Usage & Quota Card */}
      <div className="glass-card rounded-2xl p-6 space-y-4 border border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 rounded-xl text-indigo-400">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Monthly AI Generation Quota</h4>
              <p className="text-xs text-slate-400">Tokens refresh on the 1st of every month</p>
            </div>
          </div>
          <button
            onClick={() =>
              addToast({
                title: 'Plan Upgrade',
                message: 'Redirecting to subscription billing portal...',
                type: 'info',
              })
            }
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 rounded-xl transition-all shadow-md shadow-indigo-600/20"
          >
            Upgrade Plan
          </button>
        </div>

        <div className="space-y-2 pt-2">
          <div className="flex justify-between text-xs font-medium">
            <span className="text-slate-400">
              {profile.monthlyTokensUsed.toLocaleString()} / {profile.monthlyTokensLimit.toLocaleString()} Tokens Used
            </span>
            <span className="text-indigo-400 font-semibold">{usagePercent}%</span>
          </div>

          <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden p-0.5">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${usagePercent}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
