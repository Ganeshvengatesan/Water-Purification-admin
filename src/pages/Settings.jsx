import React from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Database,
  Save,
  ChevronRight
} from 'lucide-react';

const Settings = () => {
  const sections = [
    { title: 'General', icon: SettingsIcon, description: 'Store name, email and branding settings.' },
    { title: 'Profile', icon: User, description: 'Manage your personal admin account details.' },
    { title: 'Notifications', icon: Bell, description: 'Configure order and system alert settings.' },
    { title: 'Security', icon: Shield, description: 'Password, 2FA and login security settings.' },
    { title: 'Localization', icon: Globe, description: 'Currency, timezone and language settings.' },
    { title: 'Database', icon: Database, description: 'Backup, migration and data export settings.' },
  ];

  return (
    <div className="space-y-8 animate-fade-in max-w-5xl">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Admin Settings</h2>
          <p className="text-slate-500 font-medium">Configure your admin panel preferences and store behavior.</p>
        </div>
        <button className="bg-water-500 hover:bg-water-600 text-white font-bold py-3.5 px-8 rounded-2xl flex items-center gap-2 transition-all shadow-lg shadow-water-200">
          <Save size={20} />
          <span>Save Changes</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sections.map((section, idx) => (
          <motion.div 
            key={section.title}
            initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="flex items-center gap-6 p-8 bg-white rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-water-50 group-hover:text-water-600 transition-colors">
              <section.icon size={28} />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-slate-800 flex items-center justify-between">
                <span>{section.title} Settings</span>
                <ChevronRight size={18} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
              </h4>
              <p className="text-slate-400 text-sm font-medium mt-1">{section.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm mt-12 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-water-300 via-aqua-400 to-ocean-300 opacity-20"></div>
        <h3 className="text-2xl font-black text-slate-800 mb-8 underline decoration-water-200 underline-offset-8">Quick General Settings</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Store Name</label>
              <input 
                type="text" 
                defaultValue="SUN ENTERPRISES"
                className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-water-500/20 transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Support Email</label>
              <input 
                type="email" 
                defaultValue="support@sunenterprises.com"
                className="w-full bg-slate-50 border-none rounded-2xl py-4 px-6 text-sm font-bold text-slate-700 focus:ring-2 focus:ring-water-500/20 transition-all outline-none"
              />
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3">Admin Panel Theme</label>
              <div className="flex gap-4">
                <button className="flex-1 py-4 px-6 rounded-2xl bg-water-500 text-white font-bold text-sm shadow-lg shadow-water-100 transition-all">
                  Light Theme
                </button>
                <button className="flex-1 py-4 px-6 rounded-2xl bg-slate-50 text-slate-400 font-bold text-sm hover:bg-slate-100 transition-all">
                  Dark Theme
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
