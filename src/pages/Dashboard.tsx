import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Activity, Search, TrendingUp, Users, ChevronRight } from 'lucide-react';
import { getProjects, getLeads, runScan } from '../lib/api';
import { Project, Lead } from '../types';
import { motion } from 'motion/react';

export default function Dashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getProjects(), getLeads()]).then(([p, l]) => {
      setProjects(p);
      setLeads(l);
      setLoading(false);
    });
  }, []);

  const newLeads = leads.filter(l => l.status === 'new');
  const avgIntent = leads.length > 0 
    ? Math.round(leads.reduce((acc, l) => acc + l.intent_score, 0) / leads.length) 
    : 0;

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
          <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-widest hidden md:block">Dashboard overview</h1>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 md:hidden">Overview</h1>
        </div>
        <div className="flex items-center gap-3 md:gap-4">
          <button 
            onClick={() => {
              if (projects.length === 0) {
                alert("Create a project first!");
              } else {
                navigate('/projects');
              }
            }}
            className="text-xs font-semibold py-2 px-3 md:px-4 border border-slate-200 rounded-xl hover:bg-slate-50 flex items-center gap-2 active:scale-95 transition-all bg-white"
          >
            <Search className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Run Search</span>
          </button>
          <Link to="/projects/new" className="text-xs font-semibold py-2 px-3 md:px-4 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm shadow-indigo-200">
            + <span className="hidden sm:inline">New Project</span>
          </Link>
          <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 ml-1"></div>
        </div>
      </header>

      <div className="p-4 md:p-8 flex-1 overflow-auto flex flex-col">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6 mb-8 shrink-0"
        >
          <motion.div variants={itemVariants} className="p-4 md:p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm flex flex-col justify-center">
            <p className="text-[10px] md:text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Total Leads</p>
            <h3 className="text-2xl md:text-3xl font-light tracking-tight text-slate-900">{leads.length}</h3>
          </motion.div>
          <motion.div variants={itemVariants} className="p-4 md:p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm flex flex-col justify-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-5 bg-emerald-500 rounded-bl-full w-16 h-16 pointer-events-none" />
            <p className="text-[10px] md:text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">New This Week</p>
            <h3 className="text-2xl md:text-3xl font-light tracking-tight text-emerald-600">+{newLeads.length}</h3>
          </motion.div>
          <motion.div variants={itemVariants} className="p-4 md:p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm flex flex-col justify-center">
            <p className="text-[10px] md:text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Avg Intent Score</p>
            <h3 className="text-2xl md:text-3xl font-light tracking-tight text-slate-900">{avgIntent}%</h3>
          </motion.div>
          <motion.div variants={itemVariants} className="p-4 md:p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm flex flex-col justify-center">
            <p className="text-[10px] md:text-xs font-semibold text-slate-500 mb-1 uppercase tracking-wider">Active Scanners</p>
            <h3 className="text-2xl md:text-3xl font-light tracking-tight text-slate-900">{projects.length}</h3>
          </motion.div>
        </motion.div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          </div>
        ) : leads.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="border border-slate-200/60 bg-white rounded-3xl p-12 text-center max-w-lg mx-auto shadow-sm"
          >
            <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Activity className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-2">No leads found yet</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">Run your first scan or create a new project to start finding high-intent leads across your channels.</p>
            <Link to="/projects/new" className="inline-flex text-sm font-semibold py-3 px-6 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 active:scale-95 transition-all shadow-sm">
              Create First Project
            </Link>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 flex flex-col min-h-0 border border-slate-200/60 bg-white rounded-3xl overflow-hidden shrink-0 shadow-sm"
          >
            <div className="bg-white px-6 py-5 border-b border-slate-200/60 flex justify-between items-center shrink-0">
              <div>
                <h2 className="font-semibold text-slate-900 text-base">Recent High-Intent Leads</h2>
                <p className="text-xs text-slate-500 mt-1">Found across your active search projects</p>
              </div>
            </div>
            <div className="flex-1 overflow-auto">
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-white/95 backdrop-blur z-10 hidden sm:table-header-group">
                  <tr className="text-[10px] uppercase tracking-widest font-bold text-slate-400 border-b border-slate-100">
                    <th className="px-6 py-4">Lead Source & Title</th>
                    <th className="px-6 py-4">Intent Score</th>
                    <th className="px-6 py-4">Urgency</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/80">
                  {leads.slice(0, 5).map((lead) => (
                    <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group sm:table-row flex flex-col sm:flex-row mb-4 sm:mb-0">
                      <td className="px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:table-cell">
                        <div className="font-medium text-sm text-slate-900 line-clamp-2 sm:line-clamp-1 mb-1">{lead.title}</div>
                        <div className="text-xs text-slate-400 capitalize">{lead.source_type} • Just now</div>
                      </td>
                      <td className="hidden sm:table-cell px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                          {lead.intent_score}
                        </span>
                      </td>
                      <td className="hidden sm:table-cell px-6 py-4">
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                          lead.urgency_score > 70 ? 'bg-orange-50 text-orange-700 border-orange-100' : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}>
                          {lead.urgency_score > 70 ? 'High' : (lead.urgency_score > 40 ? 'Medium' : 'Low')}
                        </span>
                      </td>
                      <td className="hidden sm:table-cell px-6 py-4">
                        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">{lead.status}</span>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4 text-right flex justify-between sm:table-cell items-center border-t sm:border-0 border-slate-100 mt-2 sm:mt-0 pt-3 sm:pt-4">
                        <div className="flex gap-2 sm:hidden">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700">
                            {lead.intent_score} intent
                          </span>
                        </div>
                        <Link to={`/leads/${lead.id}`} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center justify-end gap-1">
                          Review <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0 delay-75" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-slate-50 border-t border-slate-100 p-4 text-center shrink-0">
              <Link to="/leads" className="text-[11px] font-bold text-slate-500 uppercase tracking-widest hover:text-slate-900 inline-block transition-colors">
                View all leads in lead center →
              </Link>
            </div>
          </motion.div>
        )}
      </div>
      <footer className="h-10 md:h-12 border-t border-slate-100/60 px-4 md:px-8 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest shrink-0 bg-white">
        <div>Last Scan: Just now</div>
        <div className="flex gap-4">
          <span className="hidden sm:inline">System Status: <span className="text-emerald-500">Optimal</span></span>
          <span className="hidden sm:inline">API Usage: 14%</span>
        </div>
      </footer>
    </div>
  );
}
