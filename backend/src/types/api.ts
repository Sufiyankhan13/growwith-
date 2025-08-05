// API request/response type definitions

import { User, UserProfile, Job, JobApplication, Company, Skill } from './database';

// Auth types
export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  userType: 'job_seeker' | 'expert' | 'recruiter';
  terms: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthResponse {
  user: UserWithProfile;
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface RefreshTokenRequest {
  refreshToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface ChangePasswordRequest {
  currentPassword: string;
  newPassword: string;
}

// OAuth types
export interface OAuthLoginRequest {
  code: string;
  redirectUri: string;
  provider: 'google' | 'linkedin' | 'github';
}

// User types
export interface UserWithProfile extends User {
  profile: UserProfile;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  headline?: string;
  summary?: string;
  location?: {
    city?: string;
    state?: string;
    country?: string;
  };
  websiteUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  twitterUrl?: string;
  portfolioUrl?: string;
  phone?: string;
  preferences?: UserProfile['preferences'];
}

export interface SearchUsersRequest {
  query?: string;
  skills?: string[];
  location?: string;
  userType?: string;
  experience?: string;
  isExpert?: boolean;
  limit?: number;
  offset?: number;
  sortBy?: 'relevance' | 'name' | 'experience' | 'rating';
  sortOrder?: 'asc' | 'desc';
}

// Skills types
export interface AddSkillRequest {
  skillId: string;
  proficiencyLevel: number;
  yearsExperience?: number;
}

export interface UpdateSkillRequest {
  proficiencyLevel?: number;
  yearsExperience?: number;
  isPrimary?: boolean;
}

export interface EndorseSkillRequest {
  userSkillId: string;
  comment?: string;
}

// Job types
export interface CreateJobRequest {
  title: string;
  description: string;
  requirements?: string;
  responsibilities?: string;
  companyId: string;
  employmentType: Job['employment_type'];
  remoteType: Job['remote_type'];
  experienceLevel: Job['experience_level'];
  location?: Job['location'];
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  salaryPeriod?: Job['salary_period'];
  requiredSkills: string[];
  preferredSkills?: string[];
  benefits?: string[];
  applicationDeadline?: Date;
  positionsAvailable?: number;
  isFeatured?: boolean;
  isUrgent?: boolean;
  screeningQuestions?: Job['screening_questions'];
}

export interface UpdateJobRequest {
  title?: string;
  description?: string;
  requirements?: string;
  responsibilities?: string;
  employmentType?: Job['employment_type'];
  remoteType?: Job['remote_type'];
  experienceLevel?: Job['experience_level'];
  location?: Job['location'];
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  salaryPeriod?: Job['salary_period'];
  requiredSkills?: string[];
  preferredSkills?: string[];
  benefits?: string[];
  applicationDeadline?: Date;
  positionsAvailable?: number;
  isFeatured?: boolean;
  isUrgent?: boolean;
  status?: Job['status'];
  screeningQuestions?: Job['screening_questions'];
}

export interface SearchJobsRequest {
  query?: string;
  location?: string;
  remoteType?: string[];
  employmentType?: string[];
  experienceLevel?: string[];
  salaryMin?: number;
  salaryMax?: number;
  skills?: string[];
  companyId?: string;
  companySize?: string[];
  industry?: string[];
  isUrgent?: boolean;
  isFeatured?: boolean;
  postedSince?: 'day' | 'week' | 'month';
  limit?: number;
  offset?: number;
  sortBy?: 'relevance' | 'date' | 'salary' | 'company';
  sortOrder?: 'asc' | 'desc';
}

export interface JobWithDetails extends Job {
  company: Company;
  required_skills_details: Skill[];
  preferred_skills_details: Skill[];
  applications_count: number;
  views_count: number;
  is_saved?: boolean;
  is_applied?: boolean;
  match_score?: number;
}

// Job application types
export interface ApplyToJobRequest {
  jobId: string;
  resumeUrl?: string;
  coverLetter?: string;
  screeningAnswers?: Array<{
    question: string;
    answer: string;
  }>;
}

export interface UpdateApplicationStatusRequest {
  status: JobApplication['status'];
  feedback?: string;
  rejectionReason?: string;
}

// Company types
export interface CreateCompanyRequest {
  name: string;
  description?: string;
  websiteUrl?: string;
  industry?: string;
  companySize?: Company['company_size'];
  foundedYear?: number;
  headquarters?: Company['headquarters'];
  companyType?: Company['company_type'];
  techStack?: string[];
  benefits?: string[];
  socialMedia?: Company['social_media'];
}

export interface UpdateCompanyRequest {
  name?: string;
  description?: string;
  websiteUrl?: string;
  industry?: string;
  companySize?: Company['company_size'];
  foundedYear?: number;
  headquarters?: Company['headquarters'];
  companyType?: Company['company_type'];
  revenueRange?: string;
  employeeCount?: number;
  growthRate?: number;
  cultureMetrics?: Company['culture_metrics'];
  techStack?: string[];
  benefits?: string[];
  socialMedia?: Company['social_media'];
  isHiring?: boolean;
}

export interface SearchCompaniesRequest {
  query?: string;
  industry?: string[];
  companySize?: string[];
  location?: string;
  isHiring?: boolean;
  isVerified?: boolean;
  minRating?: number;
  techStack?: string[];
  limit?: number;
  offset?: number;
  sortBy?: 'relevance' | 'name' | 'size' | 'rating' | 'founded';
  sortOrder?: 'asc' | 'desc';
}

// Pagination types
export interface PaginationRequest {
  limit?: number;
  offset?: number;
  page?: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Generic API response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: string[];
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
  timestamp: string;
}

// File upload types
export interface FileUploadResponse {
  url: string;
  filename: string;
  size: number;
  mimetype: string;
}

// Analytics types
export interface UserAnalytics {
  profileViews: number;
  jobApplications: number;
  savedJobs: number;
  connections: number;
  endorsements: number;
}

export interface JobAnalytics {
  views: number;
  applications: number;
  viewsThisWeek: number;
  applicationsThisWeek: number;
  averageMatchScore: number;
  topSources: Array<{
    source: string;
    count: number;
  }>;
}

export interface CompanyAnalytics {
  totalJobs: number;
  activeJobs: number;
  totalApplications: number;
  applicationsThisMonth: number;
  averageTimeToHire: number;
  topSkillsRequested: Array<{
    skill: string;
    count: number;
  }>;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: 'job_match' | 'application_update' | 'connection_request' | 'message' | 'system';
  title: string;
  message: string;
  data?: Record<string, any>;
  isRead: boolean;
  createdAt: Date;
}

// WebSocket event types
export interface WebSocketEvents {
  // Connection events
  'user:online': { userId: string };
  'user:offline': { userId: string };
  
  // Notification events
  'notification:new': Notification;
  'notification:read': { notificationId: string };
  
  // Job events
  'job:new_match': { jobId: string; userId: string; matchScore: number };
  'job:application_update': { applicationId: string; status: string };
  
  // Message events
  'message:new': { conversationId: string; message: any };
  'message:typing': { conversationId: string; userId: string };
  'message:read': { messageId: string };
}

// Health check types
export interface HealthCheck {
  status: 'healthy' | 'unhealthy' | 'degraded';
  timestamp: Date;
  checks: {
    database: HealthStatus;
    redis: HealthStatus;
    memory: HealthStatus;
  };
  version: string;
  uptime: number;
}

export interface HealthStatus {
  status: 'healthy' | 'unhealthy';
  timestamp: Date;
  error?: string;
  metadata?: Record<string, any>;
}