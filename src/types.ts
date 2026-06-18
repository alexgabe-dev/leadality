export type Project = {
  id: string;
  user_id: string;
  name: string;
  service_description: string;
  target_customer: string;
  preferred_language: string;
  email_digest_enabled: boolean;
  created_at: string;
  updated_at: string;
  last_scan_at?: string;
  // relations
  keywords?: Keyword[];
  sources?: Source[];
};

export type Keyword = {
  id: string;
  project_id: string;
  keyword: string;
  type: 'include' | 'exclude';
};

export type Source = {
  id: string;
  project_id: string;
  source_type: 'reddit' | 'hackernews' | 'job_board';
  enabled: boolean;
  config: any;
};

export type Lead = {
  id: string;
  user_id: string;
  project_id: string;
  source_type: string;
  source_url: string;
  title: string;
  original_text: string;
  author: string;
  company_name?: string;
  summary: string;
  detected_need: string;
  intent_score: number;
  fit_score: number;
  urgency_score: number;
  reason: string;
  suggested_reply: string;
  suggested_next_step: string;
  status: 'new' | 'saved' | 'contacted' | 'dismissed';
  created_at: string;
};

export type ScanRun = {
  id: string;
  project_id: string;
  user_id: string;
  status: 'running' | 'completed' | 'failed';
  items_found: number;
  leads_created: number;
  error_message?: string;
  started_at: string;
  completed_at?: string;
};
