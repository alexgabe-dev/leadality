import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { getProject, runScan } from '../lib/api';
import { Project } from '../types';
import { FolderOpen, ArrowLeft, Play, Search, Bell } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'motion/react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    if (id) getProject(id).then(p => { setProject(p); setLoading(false); });
  }, [id]);

  const handleScan = async () => {
    if (!project) return;
    setScanning(true);
    try {
      const res = await runScan(project.id);
      alert(`Scan complete. Found ${res.newLeads} new leads.`);
    } catch (err) {
      alert("Scan failed.");
    } finally {
      setScanning(false);
    }
  };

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

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 md:bg-white">
      <header className="h-16 md:h-20 border-b border-slate-200/60 px-4 md:px-8 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3 md:gap-4 shrink-0 min-w-0">
          <Link to="/projects" className="text-slate-400 hover:text-indigo-600 transition-colors p-2 -ml-2 rounded-lg hover:bg-slate-50 active:scale-95 shrink-0">
            <ArrowLeft className="w-5 h-5 sm:w-4 sm:h-4" />
          </Link>
          <div className="h-4 w-px bg-slate-200 hidden sm:block shrink-0"></div>
          <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-widest hidden md:block truncate">
            {loading ? '...' : project?.name || 'Project'}
          </h1>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 md:hidden truncate">
            {loading ? '...' : project?.name || 'Project'}
          </h1>
        </div>
        <div className="flex items-center shrink-0 ml-4">
          <button 
            onClick={handleScan}
            disabled={scanning || loading || !project}
            className="text-xs font-semibold py-2 px-3 md:px-4 border border-slate-200 rounded-xl hover:bg-indigo-50 hover:text-indigo-600 flex items-center gap-2 disabled:opacity-50 transition-all active:scale-95 bg-white shadow-sm"
          >
            {scanning ? <div className="w-4 h-4 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" /> : <Play className="w-4 h-4" />}
            <span className="hidden sm:inline">Run Search</span>
          </button>
        </div>
      </header>

      <div className="p-4 md:p-8 flex-1 overflow-auto flex flex-col items-center">
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : !project ? (
          <div className="text-center py-12 text-slate-500 text-sm">Project not found.</div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="w-full max-w-4xl space-y-6 md:space-y-8"
          >
            <motion.div variants={itemVariants} className="px-2 md:px-0">
              <h2 className="text-2xl md:text-3xl font-light tracking-tight text-slate-900">{project.name}</h2>
              <p className="text-slate-500 text-[11px] md:text-xs uppercase tracking-widest font-bold mt-2 flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-slate-400" />
                Created {formatDistanceToNow(new Date(project.created_at))} ago
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
              <div className="md:col-span-2 space-y-4 md:space-y-6">
                <div className="p-6 md:p-8 rounded-3xl border border-slate-200/60 bg-white shadow-sm">
                  <h3 className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-6 ml-1">Service Configuration</h3>
                  <div className="space-y-6">
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 block mb-2 uppercase tracking-widest ml-1">What you sell</span>
                      <p className="text-[15px] sm:text-sm text-slate-700 bg-slate-50/50 hover:bg-slate-50 p-4 shrink-0 rounded-2xl border border-slate-200/80 leading-relaxed transition-colors">{project.service_description}</p>
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 block mb-2 uppercase tracking-widest ml-1">Target Customer</span>
                      <p className="text-[15px] sm:text-sm text-slate-700 bg-slate-50/50 hover:bg-slate-50 p-4 shrink-0 rounded-2xl border border-slate-200/80 leading-relaxed transition-colors">{project.target_customer || 'Not specified'}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 rounded-3xl border border-slate-200/60 bg-white shadow-sm">
                  <h3 className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-6 ml-1">Targeting Rules</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-slate-50/50 hover:bg-slate-50 p-5 rounded-2xl border border-slate-200/80 transition-colors">
                      <span className="text-[10px] font-bold text-indigo-500 mb-3 block uppercase tracking-widest">Include</span>
                      <p className="text-[15px] sm:text-sm text-slate-700 leading-relaxed">HubSpot, CRM, sales pipeline</p>
                    </div>
                    <div className="bg-slate-50/50 hover:bg-slate-50 p-5 rounded-2xl border border-slate-200/80 transition-colors">
                      <span className="text-[10px] font-bold text-rose-500 mb-3 block uppercase tracking-widest">Exclude</span>
                      <p className="text-[15px] sm:text-sm text-slate-700 leading-relaxed">student, course, free</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4 md:space-y-6">
                 <div className="p-6 md:p-8 rounded-3xl border border-slate-200/60 bg-white shadow-sm">
                   <h3 className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-6 flex items-center gap-2 ml-1"><Search className="w-3.5 h-3.5" /> Sources</h3>
                   <ul className="space-y-4">
                     <li className="flex items-center justify-between bg-slate-50/50 border border-slate-100 p-3 px-4 rounded-xl">
                       <span className="text-sm font-semibold text-slate-700">Reddit</span>
                       <span className="w-10 h-6 bg-indigo-500 rounded-full relative cursor-pointer shadow-inner"><span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></span></span>
                     </li>
                     <li className="flex items-center justify-between bg-slate-50/50 border border-slate-100 p-3 px-4 rounded-xl">
                       <span className="text-sm font-semibold text-slate-700">Hacker News</span>
                       <span className="w-10 h-6 bg-indigo-500 rounded-full relative cursor-pointer shadow-inner"><span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></span></span>
                     </li>
                   </ul>
                 </div>

                 <div className="p-6 md:p-8 rounded-3xl border border-slate-200/60 bg-white shadow-sm">
                   <h3 className="text-[11px] font-bold text-indigo-500 uppercase tracking-widest mb-6 flex items-center gap-2 ml-1"><Bell className="w-3.5 h-3.5" /> Notifications</h3>
                   <div className="flex items-center justify-between bg-slate-50/50 border border-slate-100 p-3 px-4 rounded-xl">
                       <span className="text-sm font-semibold text-slate-700">Daily Digest</span>
                       <span className="w-10 h-6 bg-indigo-500 rounded-full relative cursor-pointer shadow-inner"><span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></span></span>
                   </div>
                   <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mt-4 leading-relaxed px-1">Receive a daily email with the best leads from the last 24h.</p>
                 </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
