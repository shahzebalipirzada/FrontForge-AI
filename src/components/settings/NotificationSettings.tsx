import React from 'react';
import { useSettingsStore } from '../../store/useSettingsStore';
import { Bell, Volume2, Link as LinkIcon, Send } from 'lucide-react';

export const NotificationSettings: React.FC = () => {
  const { draftSettings, updateNotifications, addToast } = useSettingsStore();
  const { notifications } = draftSettings;

  const handleTestWebhook = () => {
    addToast({
      title: 'Test Webhook Dispatched',
      message: `Payload POST sent to ${notifications.webhookUrl}`,
      type: 'info',
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <div>
        <h2 className="text-xl font-bold text-slate-100 flex items-center gap-2">
          <Bell className="w-5 h-5 text-indigo-400" />
          Notification & Webhook Integration
        </h2>
        <p className="text-sm text-slate-400 mt-1">
          Configure email notifications, completion sound alerts, and automated deployment webhooks.
        </p>
      </div>

      {/* Notifications Toggles */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
          Alert Preferences
        </h3>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Email Alerts</h4>
              <p className="text-xs text-slate-400">Receive security and critical generation error notifications via email</p>
            </div>
            <button
              onClick={() => updateNotifications({ emailAlerts: !notifications.emailAlerts })}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                notifications.emailAlerts ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  notifications.emailAlerts ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div>
              <h4 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                <Volume2 className="w-4 h-4 text-slate-400" /> Generation Chime Sound
              </h4>
              <p className="text-xs text-slate-400">Play a subtle audio notification when long component tasks complete</p>
            </div>
            <button
              onClick={() => updateNotifications({ generationCompleteSound: !notifications.generationCompleteSound })}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                notifications.generationCompleteSound ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  notifications.generationCompleteSound ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-800">
            <div>
              <h4 className="text-sm font-semibold text-slate-200">Monthly Usage Reports</h4>
              <p className="text-xs text-slate-400">Receive token quota analytics and model breakdown on 1st of every month</p>
            </div>
            <button
              onClick={() => updateNotifications({ monthlyUsageReports: !notifications.monthlyUsageReports })}
              className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                notifications.monthlyUsageReports ? 'bg-indigo-600' : 'bg-slate-800'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  notifications.monthlyUsageReports ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Webhook Endpoint */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider flex items-center gap-2">
          <LinkIcon className="w-4 h-4 text-indigo-400" /> Deployment Webhook Endpoint
        </h3>
        <p className="text-xs text-slate-400">
          FrontForge AI will send HTTP POST JSON payloads to this endpoint whenever code exports are generated.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <input
            type="url"
            value={notifications.webhookUrl}
            onChange={(e) => updateNotifications({ webhookUrl: e.target.value })}
            placeholder="https://your-server.com/webhook"
            className="flex-1 bg-slate-900/90 border border-slate-800 focus:border-indigo-500/80 rounded-xl px-4 py-2.5 text-sm text-slate-200 font-mono outline-none"
          />
          <button
            onClick={handleTestWebhook}
            className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 border border-slate-700"
          >
            <Send className="w-3.5 h-3.5" /> Test Payload
          </button>
        </div>
      </div>
    </div>
  );
};
