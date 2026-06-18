import React, { useState } from 'react';
import { useAuth } from '../lib/auth';
import { motion } from 'motion/react';

export default function Settings() {
  const { user } = useAuth();
  const [digestEnabled, setDigestEnabled] = useState(true);

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  const inputClasses = "w-full px-4 py-3 border border-slate-200/80 rounded-xl text-[15px] sm:text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 bg-slate-50/50 hover:bg-slate-50 focus:bg-white transition-all duration-200 placeholder:text-slate-400";
  const disabledInputClasses = "w-full px-4 py-3 border border-slate-200/60 rounded-xl text-[15px] sm:text-sm bg-slate-100 text-slate-500 cursor-not-allowed";

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 md:bg-white">
      <header className="h-16 md:h-20 border-b border-slate-200/60 px-4 md:px-8 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-widest hidden md:block">Settings</h1>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 md:hidden">Settings</h1>
        </div>
      </header>

      <div className="p-4 md:p-8 flex-1 overflow-auto flex flex-col items-center">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="w-full max-w-3xl space-y-6"
        >
          <motion.div variants={itemVariants} className="p-6 md:p-8 rounded-3xl border border-slate-200/60 bg-white shadow-sm">
            <h3 className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-6 ml-1">Profile</h3>
            <div className="space-y-5 max-w-md">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Email address</label>
                <input 
                  disabled 
                  value={user?.email || ''} 
                  className={disabledInputClasses} 
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-2 ml-1">Full name</label>
                <input 
                  placeholder="Jane Doe" 
                  className={inputClasses} 
                />
              </div>
              <button className="mt-2 text-sm font-semibold py-3 px-8 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200">
                Save Profile
              </button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="p-6 md:p-8 rounded-3xl border border-slate-200/60 bg-white shadow-sm">
            <h3 className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-6 ml-1">Notifications</h3>
            <div className="flex items-center justify-between max-w-md bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
              <div className="pr-4">
                <p className="text-sm font-semibold text-slate-900">Daily Digest Email</p>
                <p className="text-[11px] font-semibold text-slate-500 mt-1">Receive an email with new leads.</p>
              </div>
              <button 
                onClick={() => setDigestEnabled(!digestEnabled)}
                className={`w-12 h-7 rounded-full relative transition-colors duration-300 ease-in-out shrink-0 ${digestEnabled ? 'bg-indigo-500' : 'bg-slate-300'}`}
              >
                <span className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all duration-300 ease-in-out shadow-sm ${digestEnabled ? 'left-6' : 'left-1'}`} />
              </button>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="p-6 md:p-8 rounded-3xl border border-slate-200/60 bg-white shadow-sm">
            <h3 className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-6 ml-1">Billing & Usage</h3>
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200/60 shadow-inner">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-base font-bold text-slate-900">Starter Plan</p>
                  <p className="text-[11px] font-bold text-slate-500 mt-1 uppercase tracking-widest">100 leads / month</p>
                </div>
                <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase tracking-widest text-[10px] font-bold px-3 py-1.5 rounded-lg shadow-sm">Active</span>
              </div>
              
              <div className="space-y-3 mb-8">
                <div className="flex justify-between text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <span>Usage</span>
                  <span>64 / 100</span>
                </div>
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden shadow-inner">
                  <div className="h-full bg-indigo-500 rounded-full w-[64%]"></div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <button className="w-full sm:w-auto text-sm font-semibold py-3 px-8 border border-slate-200 text-slate-900 rounded-xl hover:bg-white hover:border-slate-300 active:scale-95 transition-all bg-white shadow-sm">
                  Upgrade Plan
                </button>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Stripe disabled in MVP Mode</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
