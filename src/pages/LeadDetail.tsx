import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getLead, updateLeadStatus } from '../lib/api';
import { Lead } from '../types';
import { ArrowLeft, ExternalLink, MessageSquare, Target, Zap, Building2, CheckCircle2, Bookmark, XCircle, Copy } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function LeadDetail() {
  const { id } = useParams();
  const [lead, setLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) getLead(id).then(l => { setLead(l); setLoading(false); });
  }, [id]);

  const handleStatusChange = async (status: Lead['status']) => {
    if (!lead) return;
    await updateLeadStatus(lead.id, status);
    setLead({ ...lead, status });
  };

  const copyReply = () => {
    if (lead) {
      navigator.clipboard.writeText(lead.suggested_reply);
      alert('Copied to clipboard!');
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <header className="h-16 border-b border-slate-200 px-8 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/leads" className="text-slate-400 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="h-4 w-px bg-slate-200"></div>
          <h1 className="text-sm font-semibold text-slate-500 uppercase tracking-widest">
            {loading ? '...' : lead ? 'Lead Analysis' : 'Lead'}
          </h1>
        </div>
        <div className="flex items-center gap-2">
          {lead && (
            <>
              <button onClick={() => handleStatusChange('saved')} className="text-xs font-semibold py-2 px-4 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-2">
                <Bookmark className="w-3.5 h-3.5" /> Save
              </button>
              <button onClick={() => handleStatusChange('dismissed')} className="text-xs font-semibold py-2 px-4 border border-slate-200 rounded-lg hover:bg-slate-50 flex items-center gap-2 text-rose-600">
                <XCircle className="w-3.5 h-3.5" /> Dismiss
              </button>
              <button onClick={() => handleStatusChange('contacted')} className="text-xs font-semibold py-2 px-4 bg-slate-900 text-white rounded-lg hover:bg-slate-800 flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5" /> Mark Contacted
              </button>
            </>
          )}
        </div>
      </header>

      <div className="p-8 flex-1 overflow-auto bg-white">
        {loading ? (
          <div className="text-center py-12 text-slate-500 text-sm">Loading lead...</div>
        ) : !lead ? (
          <div className="text-center py-12 text-slate-500 text-sm">Lead not found.</div>
        ) : (
          <div className="max-w-5xl mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl font-light tracking-tight text-slate-900">{lead.title}</h2>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <MessageSquare className="w-3.5 h-3.5" /> Original Post
                  </h3>
                  <p className="text-slate-700 whitespace-pre-wrap text-sm leading-relaxed mb-6 font-serif">
                    {lead.original_text}
                  </p>
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center gap-4">
                      <span className="flex items-center gap-1">Source: <span className="capitalize font-semibold text-slate-700">{lead.source_type}</span></span>
                      <span>By: <span className="font-semibold text-slate-700">{lead.author}</span></span>
                      <span>{formatDistanceToNow(new Date(lead.created_at))} ago</span>
                    </div>
                    <a href={lead.source_url} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-indigo-500 hover:text-indigo-700 font-semibold tracking-wide uppercase text-[10px]">
                      View original <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-3 opacity-5">
                    <Target className="w-32 h-32 text-emerald-800" />
                  </div>
                  <h3 className="text-[11px] font-bold text-emerald-700 uppercase tracking-widest mb-2 relative z-10">AI Intent Summary</h3>
                  <p className="text-emerald-800 text-sm mb-4 relative z-10 leading-relaxed font-medium">{lead.summary}</p>
                  
                  <div className="bg-white/60 p-4 rounded-xl relative z-10 text-sm flex flex-col gap-3 border border-emerald-200/50">
                    <div className="flex items-start gap-2">
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-1 block w-24 shrink-0">Detected Need</span> 
                      <span className="text-emerald-900">{lead.detected_need}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-1 block w-24 shrink-0">Reason</span> 
                      <span className="text-emerald-900">{lead.reason}</span>
                    </div>
                    {lead.company_name && (
                      <div className="flex items-start gap-2">
                        <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-1 block w-24 shrink-0">Company</span> 
                        <span className="text-emerald-900 flex items-center gap-1"><Building2 className="w-3.5 h-3.5" /> {lead.company_name}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Zap className="w-3.5 h-3.5" /> Suggested Next Steps
                  </h3>
                  <p className="text-slate-700 text-sm mb-6 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">{lead.suggested_next_step}</p>
                  
                  <div className="bg-slate-900 rounded-xl p-5 relative text-slate-300">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-3 block">AI Drafted Reply</span>
                    <p className="text-sm text-slate-100 leading-relaxed pr-8 font-serif">{lead.suggested_reply}</p>
                    <button onClick={copyReply} className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-colors border border-slate-700 shadow-sm" title="Copy reply">
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="p-6 rounded-2xl border border-slate-200 bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-6">Score Breakdown</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-xs font-semibold text-slate-700">Buying Intent</span>
                        <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{lead.intent_score} / 100</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{width: `${lead.intent_score}%`}} />
                      </div>
                    </div>
                    
                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-xs font-semibold text-slate-700">Service Fit</span>
                        <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{lead.fit_score} / 100</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{width: `${lead.fit_score}%`}} />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-end mb-2">
                        <span className="text-xs font-semibold text-slate-700">Urgency</span>
                        <span className="text-xs font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">{lead.urgency_score} / 100</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 rounded-full" style={{width: `${lead.urgency_score}%`}} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200">
                   <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Lead Status</h3>
                   <p className="text-[10px] text-slate-500 mb-4 leading-relaxed tracking-wide">Current state in your pipeline.</p>
                   <span className={`inline-flex items-center px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest capitalize w-full justify-center ${
                      lead.status === 'new' ? 'bg-orange-100/50 border-orange-200 border text-orange-700' : 
                      lead.status === 'saved' ? 'bg-white border-slate-200 border text-slate-700 shadow-sm' :
                      lead.status === 'contacted' ? 'bg-emerald-100 border-emerald-200 border text-emerald-800' :
                      'bg-slate-200 text-slate-500 border-slate-300 border'
                    }`}>
                      {lead.status}
                    </span>
                </div>

              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
