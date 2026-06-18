import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProject } from '../lib/api';
import { motion } from 'motion/react';

export default function CreateProject() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    service_description: '',
    target_customer: '',
    keywords: '',
    negative_keywords: '',
    email_digest: true
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const proj = await createProject({
        name: formData.name,
        service_description: formData.service_description,
        target_customer: formData.target_customer,
      });
      // Mock keyword saving omitted for brevity
      navigate(`/projects/${proj.id}`);
    } catch (err) {
      alert("Failed to create project");
    } finally {
      setSaving(false);
    }
  };

  const inputClasses = "w-full px-4 py-3 border border-slate-200/80 rounded-xl text-[15px] sm:text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 bg-slate-50/50 hover:bg-slate-50 focus:bg-white transition-all duration-200 placeholder:text-slate-400";

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 md:bg-white">
      <header className="h-16 md:h-20 border-b border-slate-200/60 px-4 md:px-8 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-widest hidden md:block">Create Project</h1>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 md:hidden">New Project</h1>
        </div>
      </header>

      <div className="p-4 md:p-8 flex-1 overflow-auto flex flex-col items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="w-full max-w-2xl space-y-6 md:space-y-8"
        >
          <div className="px-2 md:px-0">
            <h2 className="text-2xl md:text-3xl font-light tracking-tight text-slate-900">Define your search criteria</h2>
            <p className="text-slate-500 text-sm mt-2 leading-relaxed">Provide clear parameters so the AI understands your ideal customer profile.</p>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 border border-slate-200/60 rounded-3xl shadow-sm space-y-6">
            
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Project Name</label>
              <input 
                required 
                value={formData.name}
                onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
                placeholder="e.g. CRM Consulting Leads"
                className={inputClasses}
              />
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">What do you sell?</label>
              <textarea 
                required 
                rows={3}
                value={formData.service_description}
                onChange={e => setFormData(f => ({ ...f, service_description: e.target.value }))}
                placeholder="I help small B2B companies implement HubSpot and improve their sales process."
                className={inputClasses}
              />
              <p className="text-[10px] text-slate-400 font-semibold tracking-wide ml-1 mt-1">Be specific. This helps the AI score leads accurately.</p>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Target customer</label>
              <input 
                value={formData.target_customer}
                onChange={e => setFormData(f => ({ ...f, target_customer: e.target.value }))}
                placeholder="e.g. B2B SaaS founders, marketing agencies"
                className={inputClasses}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest ml-1">Include Keywords</label>
                <textarea 
                  value={formData.keywords}
                  onChange={e => setFormData(f => ({ ...f, keywords: e.target.value }))}
                  placeholder="HubSpot, CRM setup..."
                  className={inputClasses}
                />
              </div>
              <div className="space-y-2">
                <label className="text-[11px] font-bold text-rose-500 uppercase tracking-widest ml-1">Exclude Keywords</label>
                <textarea 
                  value={formData.negative_keywords}
                  onChange={e => setFormData(f => ({ ...f, negative_keywords: e.target.value }))}
                  placeholder="student, tutorial, free..."
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-3">
              <button 
                type="button"
                onClick={() => navigate('/projects')}
                className="py-3 px-6 text-sm font-semibold text-slate-600 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors w-full sm:w-auto"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                disabled={saving}
                className="py-3 px-8 text-sm font-semibold bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 disabled:opacity-70 transition-all shadow-sm shadow-indigo-200 w-full sm:w-auto"
              >
                {saving ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Saving...
                  </span>
                ) : 'Save & Run Search'}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
