import { v4 as uuidv4 } from 'uuid';
import { Project, Lead } from '../types';
import { supabase, isMockMode } from './supabase';

// Local mock storage
let mockProjects: Project[] = [];
let mockLeads: Lead[] = [
  {
    id: uuidv4(),
    user_id: 'mock-user-1',
    project_id: 'p1',
    source_type: 'reddit',
    source_url: 'https://reddit.com/r/SaaS/comments/test',
    title: 'Looking for a HubSpot agency to help our B2B SaaS',
    original_text: 'Our sales pipeline is a mess and we need someone to properly set up HubSpot for our agency. Any recommendations?',
    author: 'throwaway_founder',
    summary: 'SaaS founder looking for HubSpot setup help',
    detected_need: 'HubSpot Implementation & Pipeline optimization',
    intent_score: 95,
    fit_score: 90,
    urgency_score: 80,
    reason: 'Explicitly asking for an agency to help with HubSpot setup.',
    suggested_reply: 'Hey there! I specialize in setting up HubSpot for B2B SaaS companies. I can help untangle your sales pipeline. Let me know if you want to chat.',
    suggested_next_step: 'Send a DM introducing yourself',
    status: 'new',
    created_at: new Date().toISOString()
  }
];

export async function getProjects(): Promise<Project[]> {
  if (!isMockMode) {
    const { data } = await supabase.from('projects').select('*').order('created_at', { ascending: false });
    return data || [];
  }
  return mockProjects;
}

export async function getProject(id: string): Promise<Project | null> {
  if (!isMockMode) {
    const { data } = await supabase.from('projects').select('*').eq('id', id).single();
    return data;
  }
  return mockProjects.find(p => p.id === id) || null;
}

export async function createProject(data: Partial<Project>): Promise<Project> {
  if (!isMockMode) {
    const { data: project } = await supabase.from('projects').insert(data).select().single();
    return project;
  }
  const newProject: Project = {
    ...data,
    id: uuidv4(),
    user_id: 'mock-user-1',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  } as Project;
  mockProjects.push(newProject);
  return newProject;
}

export async function getLeads(projectId?: string): Promise<Lead[]> {
  if (!isMockMode) {
    let query = supabase.from('leads').select('*').order('created_at', { ascending: false });
    if (projectId) {
      query = query.eq('project_id', projectId);
    }
    const { data } = await query;
    return data || [];
  }
  if (projectId) {
    return mockLeads.filter(l => l.project_id === projectId);
  }
  return mockLeads;
}

export async function getLead(id: string): Promise<Lead | null> {
  if (!isMockMode) {
    const { data } = await supabase.from('leads').select('*').eq('id', id).single();
    return data;
  }
  return mockLeads.find(l => l.id === id) || null;
}

export async function updateLeadStatus(id: string, status: Lead['status']): Promise<void> {
  if (!isMockMode) {
    await supabase.from('leads').update({ status }).eq('id', id);
  } else {
    const lead = mockLeads.find(l => l.id === id);
    if (lead) lead.status = status;
  }
}

export async function runScan(projectId: string): Promise<{ success: boolean; newLeads: number }> {
  // In a real app this would POST to our Express backend `/api/scan` to avoid exposing the OpenAI key
  const response = await fetch('/api/scan', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ projectId })
  });
  
  if (!response.ok) throw new Error('Scan failed');
  return response.json();
}
