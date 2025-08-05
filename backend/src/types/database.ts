// Database type definitions

export interface User {
  id: string;
  email: string;
  password_hash?: string;
  user_type: 'job_seeker' | 'expert' | 'recruiter' | 'admin';
  status: 'active' | 'inactive' | 'suspended' | 'deleted';
  email_verified: boolean;
  email_verified_at?: Date;
  email_verification_token?: string;
  last_login_at?: Date;
  last_login_ip?: string;
  created_at: Date;
  updated_at: Date;
}

export interface UserProfile {
  id: string;
  user_id: string;
  first_name: string;
  last_name: string;
  headline?: string;
  summary?: string;
  location?: {
    city?: string;
    state?: string;
    country?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  avatar_url?: string;
  banner_url?: string;
  website_url?: string;
  linkedin_url?: string;
  github_url?: string;
  twitter_url?: string;
  portfolio_url?: string;
  date_of_birth?: Date;
  phone?: string;
  is_expert: boolean;
  is_recruiter: boolean;
  preferences?: {
    privacy?: {
      profile_visibility: 'public' | 'private' | 'connections_only';
      show_email: boolean;
      show_phone: boolean;
    };
    notifications?: {
      email_notifications: boolean;
      job_alerts: boolean;
      connection_requests: boolean;
      message_notifications: boolean;
    };
  };
  created_at: Date;
  updated_at: Date;
}

export interface UserSession {
  id: string;
  user_id: string;
  token_hash: string;
  refresh_token_hash?: string;
  device_info?: {
    user_agent?: string;
    device_type?: string;
    os?: string;
    browser?: string;
  };
  ip_address?: string;
  expires_at: Date;
  last_used_at?: Date;
  is_active: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface OAuthAccount {
  id: string;
  user_id: string;
  provider: 'google' | 'linkedin' | 'github';
  provider_account_id: string;
  provider_account_email?: string;
  provider_data?: Record<string, any>;
  created_at: Date;
  updated_at: Date;
}

export interface PasswordResetToken {
  id: string;
  user_id: string;
  token_hash: string;
  expires_at: Date;
  used: boolean;
  used_at?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface ExpertProfile {
  id: string;
  user_id: string;
  hourly_rate?: number;
  currency: string;
  specializations: string[];
  years_experience?: number;
  rating?: number;
  total_sessions: number;
  bio?: string;
  calendly_url?: string;
  is_available: boolean;
  availability_schedule?: {
    [day: string]: {
      start: string;
      end: string;
      timezone: string;
    };
  };
  verification_status: 'pending' | 'verified' | 'rejected';
  verification_documents?: string;
  verified_at?: Date;
  created_at: Date;
  updated_at: Date;
}

export interface Skill {
  id: string;
  name: string;
  slug: string;
  category: 'technical' | 'soft' | 'language' | 'certification' | 'tool';
  description?: string;
  icon_url?: string;
  usage_count: number;
  is_trending: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface UserSkill {
  id: string;
  user_id: string;
  skill_id: string;
  proficiency_level: number; // 1-5
  years_experience?: number;
  endorsement_count: number;
  is_primary: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface SkillEndorsement {
  id: string;
  user_skill_id: string;
  endorser_id: string;
  comment?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Company {
  id: string;
  name: string;
  slug: string;
  description?: string;
  website_url?: string;
  logo_url?: string;
  banner_url?: string;
  industry?: string;
  company_size?: '1-10' | '11-50' | '51-200' | '201-500' | '501-1000' | '1001-5000' | '5000+';
  founded_year?: number;
  headquarters?: {
    city?: string;
    state?: string;
    country?: string;
    address?: string;
  };
  company_type?: 'startup' | 'corporation' | 'nonprofit' | 'government';
  revenue_range?: string;
  employee_count?: number;
  growth_rate?: number;
  rating?: number;
  culture_metrics?: {
    work_life_balance?: number;
    compensation?: number;
    career_opportunities?: number;
    management?: number;
    culture?: number;
  };
  tech_stack: string[];
  benefits: string[];
  social_media?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
  };
  is_verified: boolean;
  is_hiring: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface WorkExperience {
  id: string;
  user_id: string;
  company_id?: string;
  title: string;
  company_name: string;
  department?: string;
  employment_type: 'full_time' | 'part_time' | 'contract' | 'internship' | 'freelance';
  location?: string;
  start_date: Date;
  end_date?: Date;
  is_current: boolean;
  description?: string;
  skills_used: string[]; // Array of skill IDs
  achievements: string[];
  salary?: number;
  salary_currency: string;
  created_at: Date;
  updated_at: Date;
}

export interface Education {
  id: string;
  user_id: string;
  institution: string;
  degree?: string;
  field_of_study?: string;
  start_date?: Date;
  end_date?: Date;
  is_current: boolean;
  grade?: string;
  description?: string;
  activities: string[];
  created_at: Date;
  updated_at: Date;
}

export interface Certification {
  id: string;
  user_id: string;
  name: string;
  issuing_organization: string;
  issue_date?: Date;
  expiry_date?: Date;
  credential_id?: string;
  credential_url?: string;
  description?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Job {
  id: string;
  company_id: string;
  posted_by?: string;
  title: string;
  description: string;
  requirements?: string;
  responsibilities?: string;
  benefits: string[];
  employment_type: 'full_time' | 'part_time' | 'contract' | 'internship' | 'freelance';
  remote_type: 'on_site' | 'remote' | 'hybrid';
  experience_level: 'entry' | 'mid' | 'senior' | 'lead' | 'executive';
  location?: {
    city?: string;
    state?: string;
    country?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
    timezone?: string;
  };
  salary_min?: number;
  salary_max?: number;
  salary_currency: string;
  salary_period: 'hourly' | 'monthly' | 'yearly';
  required_skills: string[]; // Array of skill IDs
  preferred_skills: string[]; // Array of skill IDs
  application_deadline?: Date;
  status: 'draft' | 'active' | 'paused' | 'closed' | 'expired';
  views_count: number;
  applications_count: number;
  positions_available: number;
  is_featured: boolean;
  is_urgent: boolean;
  screening_questions?: Array<{
    question: string;
    type: 'text' | 'boolean' | 'multiple_choice';
    required: boolean;
    options?: string[];
  }>;
  created_at: Date;
  updated_at: Date;
}

export interface JobApplication {
  id: string;
  job_id: string;
  user_id: string;
  resume_url?: string;
  cover_letter?: string;
  screening_answers?: Array<{
    question: string;
    answer: string;
  }>;
  status: 'pending' | 'reviewing' | 'shortlisted' | 'interviewing' | 'rejected' | 'accepted';
  applied_at: Date;
  reviewed_at?: Date;
  reviewed_by?: string;
  feedback?: string;
  rejection_reason?: string;
  match_score?: number;
  ai_analysis?: {
    skills_match?: number;
    experience_match?: number;
    summary?: string;
    strengths?: string[];
    concerns?: string[];
  };
  created_at: Date;
  updated_at: Date;
}

export interface SavedJob {
  id: string;
  user_id: string;
  job_id: string;
  folder: string;
  notes?: string;
  created_at: Date;
  updated_at: Date;
}

export interface JobAlert {
  id: string;
  user_id: string;
  name: string;
  criteria: {
    keywords?: string[];
    location?: string;
    remote_type?: string[];
    employment_type?: string[];
    experience_level?: string[];
    salary_min?: number;
    salary_max?: number;
    skills?: string[];
    company_size?: string[];
  };
  frequency: 'daily' | 'weekly' | 'instant';
  is_active: boolean;
  last_sent_at?: Date;
  jobs_sent_count: number;
  created_at: Date;
  updated_at: Date;
}

export interface JobView {
  id: string;
  job_id: string;
  user_id?: string;
  ip_address?: string;
  user_agent?: string;
  referrer?: string;
  viewed_at: Date;
}

export interface JobRecommendation {
  id: string;
  user_id: string;
  job_id: string;
  score: number;
  reasons: Array<{
    type: 'skill_match' | 'experience_match' | 'location_match' | 'company_match';
    description: string;
    weight: number;
  }>;
  is_viewed: boolean;
  is_clicked: boolean;
  is_applied: boolean;
  created_at: Date;
  updated_at: Date;
}