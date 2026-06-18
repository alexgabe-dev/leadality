import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProjects, runScan } from '../lib/api';
import { Project } from '../types';
import { FolderOpen, Clock, Play } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { motion } from 'motion/react';

export default function Projects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [scanning, setScanning] = useState<string | null>(null);

  useEffect(() => {
    getProjects().then(p => {
      setProjects(p);
      setLoading(false);
    });
  }, []);

  const handleScan = async (projectId: string) => {
    setScanning(projectId);
    try {
      const res = await runScan(projectId);
      alert(`Scan complete. Found ${res.newLeads} new leads.`);
    } catch (err) {
      alert("Scan failed.");
    } finally {
      setScanning(null);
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
        <div>
          <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-widest hidden md:block">Search Projects</h1>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 md:hidden">Projects</h1>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/projects/new" className="text-xs font-semibold py-2 md:py-2.5 px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200">
            + New Project
          </Link>
        </div>
      </header>

      <div className="p-4 md:p-8 flex-1 overflow-auto">
        {loading ? (
          <div className="flex-1 flex items-center justify-center h-64">
            <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : projects.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-slate-200/60 bg-white rounded-3xl p-12 text-center shadow-sm max-w-lg mx-auto mt-8 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <FolderOpen className="w-32 h-32" />
            </div>
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 relative z-10">
              <FolderOpen className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2 relative z-10">Create your first search project</h3>
            <p className="text-slate-500 text-sm mb-8 relative z-10 leading-relaxed">Set up your keywords and sources to start discovering high-intent leads automatically.</p>
            <Link to="/projects/new" className="inline-flex text-sm font-semibold py-3 px-6 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200 relative z-10">
              Create Project
            </Link>
          </motion.div>
        ) : (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
          >
            {projects.map(project => (
              <motion.div variants={itemVariants} key={project.id} className="bg-white border border-slate-200/60 rounded-3xl p-6 shadow-sm flex flex-col hover:shadow-md hover:border-slate-300/80 transition-all duration-300 group">
                <div className="flex justify-between items-start mb-4">
                  <Link to={`/projects/${project.id}`} className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors truncate mr-2">
                    {project.name}
                  </Link>
                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-50 border border-emerald-100 text-emerald-700">
                    Active
                  </span>
                </div>
                <p className="text-sm text-slate-500 line-clamp-2 mb-8 flex-1 leading-relaxed">
                  {project.service_description}
                </p>
                
                <div className="flex items-center justify-between border-t border-slate-100 pt-5 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                      <Clock className="w-3 h-3" /> 
                      {project.last_scan_at ? formatDistanceToNow(new Date(project.last_scan_at), { addSuffix: true }) : 'Never scanned'}
                    </span>
                  </div>
                  <button 
                    onClick={() => handleScan(project.id)}
                    disabled={scanning === project.id}
                    className="p-2.5 bg-slate-50 hover:bg-indigo-50 border border-slate-200 hover:border-indigo-200 rounded-xl transition-colors text-slate-700 hover:text-indigo-600 disabled:opacity-50 active:scale-95"
                    title="Run Search"
                  >
                    {scanning === project.id ? (
                      <div className="w-4 h-4 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}
