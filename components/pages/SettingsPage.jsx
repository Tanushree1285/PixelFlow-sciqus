'use client';

import { Save } from 'lucide-react';
import { useState } from 'react';

export default function SettingsPage() {
  const [formData, setFormData] = useState({
    fullName: 'John Doe',
    email: 'john@example.com',
    company: 'Tech Corp'
  });

  const [notifications, setNotifications] = useState({
    email: true,
    marketing: false,
    activity: true
  });

  const [twoFAEnabled, setTwoFAEnabled] = useState(false);
  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    setMessage('Settings saved successfully!');
    setMessageType('success');
    setTimeout(() => setMessage(null), 3000);
  };

  const handleToggleNotification = (key) => {
    setNotifications(prev => ({ ...prev, [key]: !prev[key] }));
    setMessage(`${key.charAt(0).toUpperCase() + key.slice(1)} notification ${!notifications[key] ? 'enabled' : 'disabled'}`);
    setMessageType('success');
    setTimeout(() => setMessage(null), 3000);
  };

  const handleTwoFA = () => {
    setTwoFAEnabled(!twoFAEnabled);
    setMessage(`Two-Factor Authentication ${!twoFAEnabled ? 'enabled' : 'disabled'}`);
    setMessageType('success');
    setTimeout(() => setMessage(null), 3000);
  };

  const handleChangePassword = () => {
    setMessage('Password change link sent to your email');
    setMessageType('success');
    setTimeout(() => setMessage(null), 3000);
  };

  const inputClass = "w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-stone-800 placeholder-stone-400 focus:outline-none focus:border-stone-400 focus:ring-2 focus:ring-stone-100 transition-all";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-800 mb-2">Settings</h1>
        <p className="text-stone-400 text-sm sm:text-base">Manage your account and application preferences</p>
      </div>

      {/* Toast Message */}
      {message && (
        <div className={`rounded-xl p-4 border text-sm font-medium ${
          messageType === 'success'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
            : 'bg-red-50 border-red-200 text-red-600'
        }`}>
          {message}
        </div>
      )}

      <div className="space-y-6">
        {/* Account Settings */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200">
          <h2 className="text-xl font-semibold text-stone-800 mb-5">Account Settings</h2>
          <div className="space-y-4">
            {[
              { label: 'Full Name', name: 'fullName', type: 'text' },
              { label: 'Email Address', name: 'email', type: 'email' },
              { label: 'Company', name: 'company', type: 'text' },
            ].map((field) => (
              <div key={field.name}>
                <label className="block text-sm font-medium text-stone-600 mb-1.5">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleInputChange}
                  className={inputClass}
                />
              </div>
            ))}
            <button
              onClick={handleSaveChanges}
              className="mt-2 flex items-center gap-2 px-6 py-2.5 bg-stone-800 text-white font-semibold rounded-xl hover:bg-stone-700 transition-colors duration-300"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200">
          <h2 className="text-xl font-semibold text-stone-800 mb-5">Notifications</h2>
          <div className="space-y-4">
            {[
              { key: 'email', label: 'Email Notifications', sub: 'Receive updates via email' },
              { key: 'marketing', label: 'Marketing Emails', sub: 'Get promotional offers' },
              { key: 'activity', label: 'Account Activity', sub: 'Alerts for security events' },
            ].map((item) => (
              <div key={item.key} className="flex items-center justify-between py-1">
                <div>
                  <p className="font-medium text-stone-700">{item.label}</p>
                  <p className="text-sm text-stone-400">{item.sub}</p>
                </div>
                <input
                  type="checkbox"
                  checked={notifications[item.key]}
                  onChange={() => handleToggleNotification(item.key)}
                  className="w-5 h-5 rounded cursor-pointer accent-stone-700"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Privacy & Security */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200">
          <h2 className="text-xl font-semibold text-stone-800 mb-5">Privacy &amp; Security</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-stone-700">Two-Factor Authentication</p>
                <p className="text-sm text-stone-400">Add extra security to your account</p>
              </div>
              <button
                onClick={handleTwoFA}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                  twoFAEnabled
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-600 border border-stone-200'
                }`}
              >
                {twoFAEnabled ? '✓ Enabled' : 'Enable'}
              </button>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-stone-100">
              <div>
                <p className="font-medium text-stone-700">Change Password</p>
                <p className="text-sm text-stone-400">Update your password regularly</p>
              </div>
              <button
                onClick={handleChangePassword}
                className="px-4 py-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg text-sm text-stone-600 border border-stone-200 transition-colors duration-300"
              >
                Change
              </button>
            </div>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-2xl p-6 border border-red-100">
          <h2 className="text-xl font-semibold text-red-500 mb-4">Danger Zone</h2>
          <button
            onClick={() => {
              setMessage('Account deletion requires confirmation email. Check your inbox.');
              setMessageType('success');
              setTimeout(() => setMessage(null), 4000);
            }}
            className="px-6 py-2.5 bg-red-50 border border-red-200 text-red-500 font-semibold rounded-xl hover:bg-red-100 transition-colors duration-300"
          >
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
}
