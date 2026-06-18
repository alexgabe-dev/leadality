import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getLeads, updateLeadStatus } from '../lib/api';
import { Lead } from '../types';
import { Download, Search as SearchIcon, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function Leads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    getLeads().then(l => {
      setLeads(l);
      setLoading(false);
    });
  }, []);

  const handleStatusChange = async (id: string, status: Lead['status']) => {
    await updateLeadStatus(id, status);
    setLeads(leads.map(l => l.id === id ? { ...l, status } : l));
  };

  const filteredLeads = leads.filter(l => {
    if (filter !== 'all' && l.status !== filter) return false;
    if (searchQuery && !l.title.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const exportCSV = () => {
    const headers = ['title', 'source_type', 'detected_need', 'intent_score', 'status', 'url'];
    const rows = filteredLeads.map(l => [
      `"${l.title.replace(/"/g, '""')}"`,
      l.source_type,
      `"${l.detected_need.replace(/"/g, '""')}"`,
      l.intent_score,
      l.status,
      l.source_url
    ]);
    const csvContext = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContext], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `signalscout_leads_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50 md:bg-white">
      <header className="h-16 md:h-20 border-b border-slate-200/60 px-4 md:px-8 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-widest hidden md:block">Lead Center</h1>
          <h1 className="text-lg font-bold tracking-tight text-slate-900 md:hidden">Leads</h1>
        </div>
        <div className="flex items-center gap-4">
          <button onClick={exportCSV} className="text-xs font-semibold py-2 px-3 md:px-4 border border-slate-200 rounded-xl hover:bg-slate-50 flex items-center gap-2 active:scale-95 transition-all bg-white shadow-sm">
            <Download className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </header>

      <div className="p-4 md:p-8 flex-1 overflow-auto flex flex-col">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 flex flex-col min-h-0 border border-slate-200/60 bg-white md:rounded-3xl rounded-2xl overflow-hidden shrink-0 shadow-sm"
        >
          <div className="bg-white px-4 md:px-6 py-4 md:py-5 border-b border-slate-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
            <h2 className="font-semibold text-slate-900 text-base">All Discovered Leads</h2>
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-64">
                <SearchIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search leads..." 
                  className="w-full pl-10 pr-4 py-2 border border-slate-200/80 rounded-xl text-[15px] sm:text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 bg-slate-50/50 hover:bg-slate-50 focus:bg-white transition-all duration-200 placeholder:text-slate-400"
                />
              </div>
              <select 
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full sm:w-auto px-4 py-2 border border-slate-200/80 rounded-xl text-[15px] sm:text-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 bg-slate-50/50 hover:bg-slate-50 focus:bg-white transition-all duration-200 appearance-none font-medium text-slate-700"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="saved">Saved</option>
                <option value="contacted">Contacted</option>
                <option value="dismissed">Dismissed</option>
              </select>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-white relative">
            {loading ? (
              <div className="flex items-center justify-center h-64">
                <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
              </div>
            ) : filteredLeads.length === 0 ? (
              <div className="p-12 text-center text-slate-500 text-sm flex flex-col items-center justify-center h-full">
                <SearchIcon className="w-12 h-12 text-slate-200 mb-4" />
                <p>No leads found matching your criteria.</p>
              </div>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead className="sticky top-0 bg-white/95 backdrop-blur z-10 hidden sm:table-header-group">
                  <tr className="text-[10px] uppercase tracking-widest font-bold text-slate-400 border-b border-slate-100">
                    <th className="px-6 py-4">Potential Lead</th>
                    <th className="px-6 py-4">Intent</th>
                    <th className="px-6 py-4 hidden md:table-cell">Urgency</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/80">
                  {filteredLeads.map(lead => (
                    <tr key={lead.id} className="hover:bg-slate-50/50 transition-colors group sm:table-row flex flex-col sm:flex-row mb-4 sm:mb-0">
                      <td className="px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:table-cell">
                        <div className="font-medium text-sm text-slate-900 line-clamp-2 md:line-clamp-1 max-w-md md:max-w-xl mb-1">{lead.title}</div>
                        <div className="text-xs text-slate-400 flex items-center gap-2">
                          <span className="capitalize">{lead.source_type}</span>
                          <span>•</span>
                          <span className="truncate max-w-[200px] sm:max-w-xs">{lead.detected_need}</span>
                        </div>
                      </td>
                      <td className="hidden sm:table-cell px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                          {lead.intent_score}
                        </span>
                      </td>
                      <td className="hidden md:table-cell px-6 py-4">
                        <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border ${
                          lead.urgency_score > 70 ? 'bg-orange-50 text-orange-700 border-orange-100' : 'bg-slate-50 text-slate-600 border-slate-200'
                        }`}>
                          {lead.urgency_score > 70 ? 'High' : (lead.urgency_score > 40 ? 'Medium' : 'Low')}
                        </span>
                      </td>
                      <td className="hidden sm:table-cell px-6 py-4">
                        <div className="relative inline-block">
                          <select 
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value as any)}
                            className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg cursor-pointer border outline-none appearance-none pr-8 transition-colors ${
                              lead.status === 'new' ? 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100' : 
                              lead.status === 'saved' ? 'bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100' :
                              lead.status === 'contacted' ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' :
                              'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'
                            }`}
                          >
                            <option value="new">New</option>
                            <option value="saved">Saved</option>
                            <option value="contacted">Contacted</option>
                            <option value="dismissed">Dismissed</option>
                          </select>
                          <ChevronRight className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 rotate-90 opacity-50 pointer-events-none" />
                        </div>
                      </td>
                      <td className="px-4 sm:px-6 py-3 sm:py-4 text-right flex justify-between sm:table-cell items-center border-t sm:border-0 border-slate-100 mt-2 sm:mt-0 pt-3 sm:pt-4">
                        <div className="flex gap-2 sm:hidden items-center">
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-100">
                            {lead.intent_score} intent
                          </span>
                           <select 
                            value={lead.status}
                            onChange={(e) => handleStatusChange(lead.id, e.target.value as any)}
                            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded cursor-pointer border outline-none bg-slate-100 text-slate-600 border-slate-200"
                          >
                            <option value="new">New</option>
                            <option value="saved">Saved</option>
                            <option value="contacted">Contacted</option>
                            <option value="dismissed">Dismissed</option>
                          </select>
                        </div>
                        <Link to={`/leads/${lead.id}`} className="text-sm font-semibold text-indigo-600 hover:text-indigo-800 flex items-center justify-end gap-1">
                          Review <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity -ml-2 group-hover:ml-0 delay-75" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
