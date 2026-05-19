import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, Bell, Shield, Key, Moon, Sun, Monitor, 
  Save, LogOut, CheckCircle2
} from 'lucide-react';

export const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [theme, setTheme] = useState('dark');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'appearance', label: 'Appearance', icon: Moon },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security & API', icon: Shield },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-gray-400">Manage your account preferences and platform configurations.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id
                    ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30 ai-glow'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white border border-transparent'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Settings Content */}
        <div className="flex-1 glass-panel p-8 rounded-2xl border border-white/10 min-h-[500px]">
          
          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h3 className="text-xl font-semibold mb-6">Profile Information</h3>
              
              <div className="flex items-center space-x-6 mb-8">
                <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-2xl font-bold text-white shadow-lg">
                  AU
                </div>
                <div>
                  <button className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-lg text-sm font-medium transition-all mb-2">
                    Change Avatar
                  </button>
                  <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size of 800K</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Full Name</label>
                  <input type="text" defaultValue="Admin User" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Email Address</label>
                  <input type="email" defaultValue="admin@adaptiveai.com" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Role</label>
                  <input type="text" defaultValue="Data Scientist" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-400">Organization</label>
                  <input type="text" defaultValue="Enterprise Corp" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-purple-500 transition-colors" />
                </div>
              </div>
            </motion.div>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h3 className="text-xl font-semibold mb-6">Theme Preferences</h3>
              
              <div className="grid grid-cols-3 gap-4">
                <button 
                  onClick={() => setTheme('light')}
                  className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 hover:border-white/30'}`}
                >
                  <Sun className={`w-8 h-8 mb-3 ${theme === 'light' ? 'text-purple-400' : 'text-gray-400'}`} />
                  <span className="font-medium">Light</span>
                </button>
                <button 
                  onClick={() => setTheme('dark')}
                  className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 hover:border-white/30'}`}
                >
                  <Moon className={`w-8 h-8 mb-3 ${theme === 'dark' ? 'text-purple-400' : 'text-gray-400'}`} />
                  <span className="font-medium">Dark</span>
                </button>
                <button 
                  onClick={() => setTheme('system')}
                  className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${theme === 'system' ? 'border-purple-500 bg-purple-500/10' : 'border-white/10 hover:border-white/30'}`}
                >
                  <Monitor className={`w-8 h-8 mb-3 ${theme === 'system' ? 'text-purple-400' : 'text-gray-400'}`} />
                  <span className="font-medium">System</span>
                </button>
              </div>

              <div className="pt-6 border-t border-white/10 mt-8">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium">Compact Mode</h4>
                    <p className="text-sm text-gray-400">Reduce spacing and show more data on screen.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
                  </label>
                </div>
              </div>
            </motion.div>
          )}

          {/* Notifications Settings */}
          {activeTab === 'notifications' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h3 className="text-xl font-semibold mb-6">Notification Alerts</h3>
              
              <div className="space-y-6">
                {[
                  { title: "Model Training Complete", desc: "Get notified when your AutoML models finish training." },
                  { title: "Data Anomaly Detected", desc: "Alerts when the system finds significant outliers in uploaded data." },
                  { title: "Weekly Insights Report", desc: "Receive a summary of platform usage and predictions." },
                  { title: "System Updates", desc: "Notifications about new Adaptive AI features and maintenance." }
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between pb-4 border-b border-white/5 last:border-0">
                    <div>
                      <h4 className="font-medium">{item.title}</h4>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" defaultChecked={i < 2} className="sr-only peer" />
                      <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
                    </label>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Security & API Settings */}
          {activeTab === 'security' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h3 className="text-xl font-semibold mb-6">Security & Integrations</h3>
              
              <div className="space-y-6">
                <div>
                  <h4 className="font-medium mb-4 flex items-center">
                    <Key className="w-5 h-5 mr-2 text-purple-400" />
                    OpenAI API Key
                  </h4>
                  <div className="flex space-x-4">
                    <input type="password" defaultValue="sk-................................" className="flex-1 bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 focus:outline-none focus:border-purple-500 transition-colors text-gray-400" />
                    <button className="bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-2 rounded-lg font-medium transition-all">
                      Update
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Required for advanced Chatbot Assistant features.</p>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h4 className="font-medium mb-4">Two-Factor Authentication</h4>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400 max-w-md">Add an extra layer of security to your account by requiring a verification code upon login.</p>
                    <button className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-2 rounded-lg font-medium transition-all ai-glow">
                      Enable 2FA
                    </button>
                  </div>
                </div>

                <div className="pt-6 border-t border-white/10">
                  <h4 className="font-medium text-red-400 mb-4">Danger Zone</h4>
                  <button className="flex items-center text-red-400 hover:text-red-300 transition-colors border border-red-500/30 hover:border-red-400/50 bg-red-500/10 px-6 py-3 rounded-lg font-medium w-full sm:w-auto">
                    <LogOut className="w-5 h-5 mr-2" />
                    Sign Out of All Devices
                  </button>
                </div>
              </div>
            </motion.div>
          )}

        </div>
      </div>

      <div className="flex justify-end pt-4 border-t border-white/10">
        <button 
          onClick={handleSave}
          className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-3 rounded-xl font-semibold flex items-center transition-all ai-glow"
        >
          {saved ? (
            <>
              <CheckCircle2 className="w-5 h-5 mr-2" />
              Saved Successfully
            </>
          ) : (
            <>
              <Save className="w-5 h-5 mr-2" />
              Save Changes
            </>
          )}
        </button>
      </div>
    </div>
  );
};
