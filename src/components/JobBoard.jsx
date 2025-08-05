import { useState } from 'react'
import { 
  Search, 
  Filter, 
  MapPin, 
  Building, 
  Clock, 
  DollarSign,
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Users,
  Star,
  Calendar,
  Briefcase,
  TrendingUp,
  ChevronRight,
  Eye,
  Heart,
  UserPlus,
  MessageCircle,
  BarChart3,
  Globe,
  Award,
  Zap,
  Building2,
  Target,
  ChevronDown,
  ChevronUp,
  Network,
  PieChart,
  Activity,
  Mail,
  Phone,
  Linkedin,
  Github,
  Instagram,
  ArrowUpRight,
  Code,
  Layers,
  Users2,
  Trophy,
  Rocket,
  FileText,
  Video,
  Coffee,
  Shield,
  ThumbsUp
} from 'lucide-react'

const JobBoard = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedFilters, setSelectedFilters] = useState({
    location: '',
    salary: '',
    experience: '',
    type: ''
  })
  const [savedJobs, setSavedJobs] = useState(new Set([1, 3]))
  const [viewMode, setViewMode] = useState('jobs') // 'jobs', 'companies', 'people'
  const [selectedCompany, setSelectedCompany] = useState(null)
  const [expandedJobs, setExpandedJobs] = useState(new Set())
  const [connectedPeople, setConnectedPeople] = useState(new Set([2, 5]))

  const jobListings = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'Google',
      location: 'San Francisco, CA',
      type: 'Full-time',
      salary: '$140K - $180K',
      experience: '5+ years',
      posted: '2 days ago',
      applicants: 127,
      description: 'Join our team to build the next generation of web applications using React, TypeScript, and modern tools.',
      skills: ['React', 'TypeScript', 'GraphQL', 'Node.js'],
      benefits: ['Health Insurance', '401k', 'Remote Work', 'Stock Options'],
      logo: 'G',
      featured: true,
      matchScore: 95
    },
    {
      id: 2,
      title: 'Product Manager',
      company: 'Microsoft',
      location: 'Seattle, WA',
      type: 'Full-time',
      salary: '$130K - $160K',
      experience: '3+ years',
      posted: '1 day ago',
      applicants: 89,
      description: 'Lead product strategy and development for our enterprise software solutions.',
      skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Leadership'],
      benefits: ['Health Insurance', '401k', 'Flexible Hours', 'Learning Budget'],
      logo: 'M',
      featured: false,
      matchScore: 87
    },
    {
      id: 3,
      title: 'UX Designer',
      company: 'Airbnb',
      location: 'Austin, TX',
      type: 'Full-time',
      salary: '$110K - $140K',
      experience: '4+ years',
      posted: '3 days ago',
      applicants: 156,
      description: 'Design user experiences that delight millions of travelers worldwide.',
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      benefits: ['Health Insurance', 'Travel Credits', 'Remote Work', 'Wellness'],
      logo: 'A',
      featured: true,
      matchScore: 92
    },
    {
      id: 4,
      title: 'Data Scientist',
      company: 'Netflix',
      location: 'Los Angeles, CA',
      type: 'Full-time',
      salary: '$125K - $155K',
      experience: '3+ years',
      posted: '1 week ago',
      applicants: 203,
      description: 'Use machine learning to improve content recommendations and user engagement.',
      skills: ['Python', 'Machine Learning', 'SQL', 'Statistics'],
      benefits: ['Health Insurance', 'Netflix Subscription', 'Stock Options', 'Flexible PTO'],
      logo: 'N',
      featured: false,
      matchScore: 84
    },
    {
      id: 5,
      title: 'DevOps Engineer',
      company: 'Stripe',
      location: 'New York, NY',
      type: 'Full-time',
      salary: '$135K - $170K',
      experience: '4+ years',
      posted: '5 days ago',
      applicants: 94,
      description: 'Build and maintain infrastructure that processes billions of dollars in payments.',
      skills: ['AWS', 'Kubernetes', 'Docker', 'Terraform'],
      benefits: ['Health Insurance', '401k', 'Remote Work', 'Equipment Budget'],
      logo: 'S',
      featured: false,
      matchScore: 89
    }
  ]

  // Comprehensive Company Data
  const companies = [
    {
      id: 1,
      name: 'Google',
      logo: 'G',
      description: 'A multinational technology company specializing in Internet-related services and products.',
      website: 'google.com',
      industry: 'Technology',
      founded: 1998,
      headquarters: 'Mountain View, CA',
      size: '139,995 employees',
      revenue: '$282.8B',
      rating: 4.4,
      culture: {
        workLifeBalance: 4.2,
        compensation: 4.6,
        careerOpportunities: 4.3,
        management: 4.1,
        culture: 4.4
      },
      openJobs: 1247,
      recentHires: 156,
      projects: [
        {
          name: 'Search Algorithm Enhancement',
          department: 'Engineering',
          status: 'Active',
          team_size: 45,
          technologies: ['Python', 'TensorFlow', 'Kubernetes']
        },
        {
          name: 'Google Cloud Expansion',
          department: 'Cloud',
          status: 'Active',
          team_size: 120,
          technologies: ['Go', 'Docker', 'Terraform']
        },
        {
          name: 'Android 15 Development',
          department: 'Mobile',
          status: 'In Development',
          team_size: 89,
          technologies: ['Kotlin', 'Java', 'C++']
        }
      ],
      benefits: ['Health Insurance', '401k', 'Free Meals', 'Stock Options', 'Learning Budget', 'Flexible Hours'],
      locations: ['Mountain View, CA', 'New York, NY', 'Austin, TX', 'Seattle, WA'],
      hiringTrends: {
        engineering: 45,
        sales: 23,
        marketing: 18,
        operations: 14
      },
      techStack: ['Python', 'Java', 'Go', 'JavaScript', 'Kubernetes', 'TensorFlow', 'Angular', 'React'],
      recentNews: [
        'Google announces new AI research lab',
        'Major cloud infrastructure expansion',
        'New sustainability initiatives launched'
      ],
      socialMedia: {
        linkedin: 'google',
        github: 'google',
        instagram: 'google'
      }
    },
    {
      id: 2,
      name: 'Microsoft',
      logo: 'M',
      description: 'Leading technology company developing software, services, devices and solutions.',
      website: 'microsoft.com',
      industry: 'Technology',
      founded: 1975,
      headquarters: 'Redmond, WA',
      size: '221,000 employees',
      revenue: '$211.9B',
      rating: 4.5,
      culture: {
        workLifeBalance: 4.3,
        compensation: 4.5,
        careerOpportunities: 4.4,
        management: 4.2,
        culture: 4.5
      },
      openJobs: 892,
      recentHires: 134,
      projects: [
        {
          name: 'Azure AI Platform',
          department: 'Cloud & AI',
          status: 'Active',
          team_size: 67,
          technologies: ['C#', 'Python', 'Azure', 'Machine Learning']
        },
        {
          name: 'Office 365 Modernization',
          department: 'Productivity',
          status: 'Active',
          team_size: 89,
          technologies: ['React', 'TypeScript', 'GraphQL']
        }
      ],
      benefits: ['Health Insurance', '401k', 'Stock Purchase Plan', 'Wellness Programs', 'Education Assistance'],
      locations: ['Redmond, WA', 'San Francisco, CA', 'New York, NY', 'Austin, TX'],
      hiringTrends: {
        engineering: 52,
        sales: 21,
        marketing: 15,
        operations: 12
      },
      techStack: ['C#', 'TypeScript', 'Azure', 'React', 'Python', '.NET', 'SQL Server'],
      recentNews: [
        'Microsoft Azure reaches new milestones',
        'Partnership with OpenAI expands',
        'New cybersecurity initiatives announced'
      ],
      socialMedia: {
        linkedin: 'microsoft',
        github: 'microsoft',
        instagram: 'microsoft'
      }
    },
    {
      id: 3,
      name: 'Airbnb',
      logo: 'A',
      description: 'Online marketplace for short-term homestays and experiences.',
      website: 'airbnb.com',
      industry: 'Travel & Hospitality',
      founded: 2008,
      headquarters: 'San Francisco, CA',
      size: '6,132 employees',
      revenue: '$8.4B',
      rating: 4.3,
      culture: {
        workLifeBalance: 4.1,
        compensation: 4.3,
        careerOpportunities: 4.2,
        management: 4.0,
        culture: 4.4
      },
      openJobs: 234,
      recentHires: 45,
      projects: [
        {
          name: 'Host Experience Platform',
          department: 'Product',
          status: 'Active',
          team_size: 23,
          technologies: ['React', 'Node.js', 'GraphQL']
        },
        {
          name: 'Global Expansion Initiative',
          department: 'International',
          status: 'Planning',
          team_size: 34,
          technologies: ['React Native', 'Python', 'AWS']
        }
      ],
      benefits: ['Health Insurance', 'Annual Travel Credit', 'Equity', 'Wellness Stipend', 'Learning Budget'],
      locations: ['San Francisco, CA', 'New York, NY', 'Berlin, Germany', 'Singapore'],
      hiringTrends: {
        engineering: 41,
        design: 28,
        marketing: 19,
        operations: 12
      },
      techStack: ['React', 'Node.js', 'Python', 'GraphQL', 'AWS', 'Docker', 'Kubernetes'],
      recentNews: [
        'Airbnb introduces new safety features',
        'Expansion into luxury travel segment',
        'Sustainability commitments announced'
      ],
      socialMedia: {
        linkedin: 'airbnb',
        github: 'airbnb',
        instagram: 'airbnb'
      }
    }
  ]

  // Employee Directory Data
  const employees = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'Senior Engineering Manager',
      company: 'Google',
      companyId: 1,
      department: 'Engineering',
      experience: '8 years',
      location: 'Mountain View, CA',
      skills: ['React', 'Python', 'Leadership', 'System Design'],
      avatar: 'SC',
      bio: 'Leading frontend infrastructure at Google. Passionate about building scalable web applications.',
      education: 'Stanford University - MS Computer Science',
      previousCompanies: ['Facebook', 'Uber'],
      recentProjects: ['Search Algorithm Enhancement', 'Mobile Web Performance'],
      canConnect: true,
      mutualConnections: 12,
      responseTime: '2 hours',
      hiredAt: '2019-03-15',
      promotions: 2,
      socialMedia: {
        linkedin: 'sarahchen-eng',
        github: 'sarahc-dev'
      }
    },
    {
      id: 2,
      name: 'Marcus Johnson',
      role: 'Principal Product Manager',
      company: 'Microsoft',
      companyId: 2,
      department: 'Cloud & AI',
      experience: '10 years',
      location: 'Seattle, WA',
      skills: ['Product Strategy', 'Data Analysis', 'AI/ML', 'Leadership'],
      avatar: 'MJ',
      bio: 'Driving product innovation in Azure AI. Former startup founder with a passion for emerging technologies.',
      education: 'MIT - MBA, UC Berkeley - BS Computer Science',
      previousCompanies: ['Amazon', 'Own Startup'],
      recentProjects: ['Azure AI Platform', 'Cognitive Services'],
      canConnect: true,
      mutualConnections: 8,
      responseTime: '4 hours',
      hiredAt: '2018-01-20',
      promotions: 3,
      socialMedia: {
        linkedin: 'marcus-johnson-pm',
        github: 'mjohnson-ai'
      }
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      role: 'Senior UX Designer',
      company: 'Airbnb',
      companyId: 3,
      department: 'Design',
      experience: '6 years',
      location: 'San Francisco, CA',
      skills: ['User Research', 'Figma', 'Design Systems', 'Prototyping'],
      avatar: 'ER',
      bio: 'Creating delightful experiences for millions of travelers. Advocate for inclusive design practices.',
      education: 'Art Center College of Design - MFA Interaction Design',
      previousCompanies: ['IDEO', 'Dropbox'],
      recentProjects: ['Host Experience Platform', 'Mobile App Redesign'],
      canConnect: true,
      mutualConnections: 15,
      responseTime: '1 hour',
      hiredAt: '2020-08-10',
      promotions: 1,
      socialMedia: {
        linkedin: 'elena-rodriguez-ux',
        instagram: 'elena.designs'
      }
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Staff Software Engineer',
      company: 'Google',
      companyId: 1,
      department: 'Engineering',
      experience: '12 years',
      location: 'New York, NY',
      skills: ['Distributed Systems', 'Go', 'Kubernetes', 'Architecture'],
      avatar: 'DK',
      bio: 'Building next-generation infrastructure at Google. Open source contributor and tech conference speaker.',
      education: 'Carnegie Mellon - MS Computer Science',
      previousCompanies: ['Netflix', 'Twitter'],
      recentProjects: ['Google Cloud Expansion', 'Infrastructure Modernization'],
      canConnect: true,
      mutualConnections: 23,
      responseTime: '6 hours',
      hiredAt: '2017-05-30',
      promotions: 4,
      socialMedia: {
        linkedin: 'david-kim-swe',
        github: 'dkim-infra'
      }
    },
    {
      id: 5,
      name: 'Ashley Park',
      role: 'Data Science Manager',
      company: 'Microsoft',
      companyId: 2,
      department: 'AI Research',
      experience: '9 years',
      location: 'Redmond, WA',
      skills: ['Machine Learning', 'Python', 'Statistics', 'Team Leadership'],
      avatar: 'AP',
      bio: 'Leading ML research initiatives at Microsoft. PhD in Machine Learning, published researcher.',
      education: 'Stanford - PhD Machine Learning, UC Berkeley - BS Mathematics',
      previousCompanies: ['Google', 'DeepMind'],
      recentProjects: ['Azure AI Platform', 'Responsible AI Framework'],
      canConnect: true,
      mutualConnections: 19,
      responseTime: '3 hours',
      hiredAt: '2019-11-01',
      promotions: 2,
      socialMedia: {
        linkedin: 'ashley-park-ds',
        github: 'apark-ml'
      }
    }
  ]

  const handleSaveJob = (jobId) => {
    const newSavedJobs = new Set(savedJobs)
    if (savedJobs.has(jobId)) {
      newSavedJobs.delete(jobId)
    } else {
      newSavedJobs.add(jobId)
    }
    setSavedJobs(newSavedJobs)
  }

  const handleConnect = (personId) => {
    const newConnections = new Set(connectedPeople)
    if (connectedPeople.has(personId)) {
      newConnections.delete(personId)
    } else {
      newConnections.add(personId)
    }
    setConnectedPeople(newConnections)
  }

  const toggleJobExpansion = (jobId) => {
    const newExpanded = new Set(expandedJobs)
    if (expandedJobs.has(jobId)) {
      newExpanded.delete(jobId)
    } else {
      newExpanded.add(jobId)
    }
    setExpandedJobs(newExpanded)
  }

  const filterOptions = {
    location: ['San Francisco, CA', 'Seattle, WA', 'Austin, TX', 'Los Angeles, CA', 'New York, NY'],
    salary: ['$100K+', '$120K+', '$140K+', '$160K+'],
    experience: ['1-2 years', '3-5 years', '5+ years', '10+ years'],
    type: ['Full-time', 'Part-time', 'Contract', 'Remote']
  }

  // Render different view modes
  const renderJobsView = () => (
    <div className="space-y-8">
      {jobListings.map((job) => (
        <div key={job.id} className={`group bg-white/80 backdrop-blur-sm rounded-2xl p-8 border hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300 ${job.featured ? 'border-blue-300 ring-2 ring-blue-100' : 'border-slate-200'}`}>
          {job.featured && (
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full animate-pulse"></div>
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">✨ Featured</span>
            </div>
          )}
          
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start space-x-6">
              <div className="w-18 h-18 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center border border-slate-200 shadow-sm group-hover:shadow-md transition-all duration-300">
                <span className="text-2xl font-bold text-slate-700">{job.logo}</span>
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-4 mb-4">
                  <h3 className="text-3xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors duration-300">{job.title}</h3>
                  <div className="px-4 py-2 bg-gradient-to-r from-emerald-100 to-teal-100 text-emerald-700 rounded-full text-sm font-semibold border border-emerald-200">
                    🎯 {job.matchScore}% match
                  </div>
                </div>
                
                <div className="flex items-center space-x-6 text-slate-600 mb-6">
                  <button 
                    onClick={() => setSelectedCompany(companies.find(c => c.name === job.company))}
                    className="font-semibold text-blue-600 hover:text-blue-700 transition-colors duration-200 text-lg"
                  >
                    {job.company}
                  </button>
                  <span className="text-slate-500 flex items-center space-x-1">
                    <MapPin className="w-4 h-4" />
                    <span>{job.location}</span>
                  </span>
                  <span className="text-slate-500 flex items-center space-x-1">
                    <Clock className="w-4 h-4" />
                    <span>{job.posted}</span>
                  </span>
                </div>

                <p className="text-slate-700 mb-8 leading-relaxed text-lg">{job.description}</p>

                <div className="flex flex-wrap gap-3 mb-8">
                  {job.skills.map((skill, index) => (
                    <span key={index} className="px-4 py-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 rounded-xl text-sm font-medium border border-blue-200 hover:shadow-sm transition-all duration-200">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-8 text-slate-600">
                    <span className="font-semibold text-lg flex items-center space-x-1">
                      <DollarSign className="w-5 h-5 text-emerald-500" />
                      <span>{job.salary}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Briefcase className="w-4 h-4 text-blue-500" />
                      <span>{job.experience}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Users className="w-4 h-4 text-purple-500" />
                      <span>{job.applicants} applicants</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleSaveJob(job.id)}
                className={`p-4 rounded-xl transition-all duration-200 border ${
                  savedJobs.has(job.id)
                    ? 'text-pink-600 bg-pink-50 border-pink-200 shadow-sm'
                    : 'text-slate-500 hover:text-pink-600 hover:bg-pink-50 border-slate-200 hover:border-pink-200'
                }`}
              >
                {savedJobs.has(job.id) ? (
                  <BookmarkCheck className="w-5 h-5" />
                ) : (
                  <Bookmark className="w-5 h-5" />
                )}
              </button>
              <button 
                onClick={() => toggleJobExpansion(job.id)}
                className="p-4 rounded-xl text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 border border-slate-200 hover:border-blue-200"
              >
                {expandedJobs.has(job.id) ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </button>
              <button className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-xl hover:from-blue-600 hover:to-indigo-600 transition-all duration-200 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 font-semibold">
                <span>Apply Now</span>
                <ExternalLink className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Expanded Job Details */}
          {expandedJobs.has(job.id) && (
            <div className="pt-6 border-t border-gray-200 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Company Insights</h4>
                  <div className="space-y-3 text-sm text-gray-600">
                    <div className="flex justify-between">
                      <span>Team Size:</span>
                      <span className="font-medium">{companies.find(c => c.name === job.company)?.size || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Recent Hires:</span>
                      <span className="font-medium">{companies.find(c => c.name === job.company)?.recentHires || 'N/A'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Rating:</span>
                      <span className="font-medium">{companies.find(c => c.name === job.company)?.rating || 'N/A'}/5</span>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Team Members</h4>
                  <div className="space-y-3">
                    {employees.filter(e => e.company === job.company).slice(0, 2).map(employee => (
                      <div key={employee.id} className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-700 text-xs font-medium">
                          {employee.avatar}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">{employee.name}</div>
                          <div className="text-xs text-gray-600">{employee.role}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h4 className="font-semibold text-gray-900 mb-4">Tech Stack</h4>
                  <div className="flex flex-wrap gap-2">
                    {(companies.find(c => c.name === job.company)?.techStack || []).slice(0, 4).map((tech, index) => (
                      <span key={index} className="px-3 py-1 bg-white text-gray-700 rounded-lg text-xs border border-gray-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Benefits */}
          <div className="pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-3">
                {job.benefits.slice(0, 4).map((benefit, index) => (
                  <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm">
                    {benefit}
                  </span>
                ))}
              </div>
              <button 
                onClick={() => setSelectedCompany(companies.find(c => c.name === job.company))}
                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 text-sm transition-colors"
              >
                <span>View Company</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )

  const renderCompaniesView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {companies.map((company) => (
        <div key={company.id} className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-md transition-all duration-200">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-start space-x-6">
              <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center text-gray-700 font-bold text-2xl border border-gray-200">
                {company.logo}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <h3 className="text-2xl font-semibold text-gray-900">{company.name}</h3>
                  <div className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                    {company.rating}/5
                  </div>
                </div>
                <p className="text-gray-600 mb-4 text-lg leading-relaxed">{company.description}</p>
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <span>{company.headquarters}</span>
                  <span>{company.size}</span>
                  <span>Founded {company.founded}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Company Stats */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-2xl font-bold text-gray-900">{company.openJobs}</div>
              <div className="text-sm text-gray-600">Open Jobs</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-2xl font-bold text-gray-900">{company.recentHires}</div>
              <div className="text-sm text-gray-600">Recent Hires</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="text-2xl font-bold text-gray-900">{company.projects.length}</div>
              <div className="text-sm text-gray-600">Active Projects</div>
            </div>
          </div>

          {/* Active Projects */}
          <div className="mb-6">
            <h4 className="font-semibold text-gray-900 mb-4">Active Projects</h4>
            <div className="space-y-3">
              {company.projects.slice(0, 2).map((project, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div>
                    <div className="font-medium text-gray-900">{project.name}</div>
                    <div className="text-sm text-gray-600">{project.department} • {project.team_size} members</div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 2).map((tech, techIndex) => (
                      <span key={techIndex} className="px-3 py-1 bg-white text-gray-700 rounded-lg text-xs border border-gray-200">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-between pt-6 border-t border-gray-200">
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm border border-gray-200">
                <Users className="w-4 h-4" />
                <span>View Team</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm border border-gray-200">
                <Globe className="w-4 h-4" />
                <span>Website</span>
              </button>
            </div>
            <button 
              onClick={() => setSelectedCompany(company)}
              className="flex items-center space-x-2 px-6 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm"
            >
              <span>View Profile</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )

  const renderPeopleView = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {employees.map((person) => (
        <div key={person.id} className="bg-white rounded-lg p-8 border border-gray-200 hover:shadow-md transition-all duration-200">
          <div className="text-center mb-6">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 font-bold text-xl mx-auto mb-4 border border-gray-200">
              {person.avatar}
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-1">{person.name}</h3>
            <p className="text-gray-600 mb-1">{person.role}</p>
            <p className="text-gray-900 font-medium">{person.company}</p>
          </div>

          <div className="space-y-4 mb-6 bg-gray-50 rounded-lg p-4 border border-gray-200">
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Experience:</span>
              <span className="font-medium text-gray-900">{person.experience}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Location:</span>
              <span className="font-medium text-gray-900">{person.location}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Mutual:</span>
              <span className="font-medium text-gray-900">{person.mutualConnections} connections</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-600">Response:</span>
              <span className="font-medium text-gray-900">{person.responseTime}</span>
            </div>
          </div>

          <div className="mb-6">
            <p className="text-gray-700 leading-relaxed">{person.bio}</p>
          </div>

          <div className="mb-6">
            <div className="flex flex-wrap gap-2">
              {person.skills.slice(0, 4).map((skill, index) => (
                <span key={index} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-lg text-sm border border-gray-200">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => handleConnect(person.id)}
              className={`flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-lg transition-colors border ${
                connectedPeople.has(person.id)
                  ? 'bg-gray-100 text-gray-900 border-gray-200'
                  : 'bg-gray-900 text-white hover:bg-gray-800 border-gray-900'
              }`}
            >
              {connectedPeople.has(person.id) ? (
                <>
                  <ThumbsUp className="w-4 h-4" />
                  <span>Connected</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4" />
                  <span>Connect</span>
                </>
              )}
            </button>
            <button className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors border border-gray-200">
              <MessageCircle className="w-4 h-4" />
            </button>
            <button className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors border border-gray-200">
              <Mail className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 min-h-screen">
      {/* Company Profile Modal */}
      {selectedCompany && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-200 shadow-2xl">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center text-slate-700 font-bold text-2xl border border-slate-200 shadow-sm">
                    {selectedCompany.logo}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedCompany.name}</h2>
                    <p className="text-gray-600">{selectedCompany.industry} • {selectedCompany.size}</p>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedCompany(null)}
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Company Overview */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">About {selectedCompany.name}</h3>
                <p className="text-gray-700 leading-relaxed mb-4">{selectedCompany.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-blue-50 rounded-lg">
                    <div className="text-xl font-bold text-blue-600">{selectedCompany.openJobs}</div>
                    <div className="text-xs text-blue-700">Open Positions</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-600">{selectedCompany.recentHires}</div>
                    <div className="text-xs text-green-700">Recent Hires</div>
                  </div>
                  <div className="text-center p-3 bg-purple-50 rounded-lg">
                    <div className="text-xl font-bold text-purple-600">{selectedCompany.rating}</div>
                    <div className="text-xs text-purple-700">Rating</div>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 rounded-lg">
                    <div className="text-xl font-bold text-yellow-600">{selectedCompany.revenue}</div>
                    <div className="text-xs text-yellow-700">Revenue</div>
                  </div>
                </div>
              </div>

              {/* Active Projects */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Rocket className="w-5 h-5 mr-2" />
                  Active Projects
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedCompany.projects.map((project, index) => (
                    <div key={index} className="card p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{project.name}</h4>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          project.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {project.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">{project.department} • {project.team_size} team members</p>
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.map((tech, techIndex) => (
                          <span key={techIndex} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Team Members */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
                  <Users2 className="w-5 h-5 mr-2" />
                  Team Members
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {employees.filter(e => e.company === selectedCompany.name).map((employee) => (
                    <div key={employee.id} className="card p-4 text-center">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold mx-auto mb-2">
                        {employee.avatar}
                      </div>
                      <h4 className="font-medium text-gray-900 text-sm">{employee.name}</h4>
                      <p className="text-xs text-gray-600">{employee.role}</p>
                      <p className="text-xs text-gray-500">{employee.experience}</p>
                      <div className="flex justify-center space-x-1 mt-2">
                        <button className="p-1 bg-blue-100 text-blue-600 rounded">
                          <UserPlus className="w-3 h-3" />
                        </button>
                        <button className="p-1 bg-gray-100 text-gray-600 rounded">
                          <MessageCircle className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Culture & Benefits */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Company Culture</h3>
                  <div className="space-y-2">
                    {Object.entries(selectedCompany.culture).map(([key, value]) => (
                      <div key={key} className="flex items-center justify-between">
                        <span className="text-sm capitalize text-gray-600">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-blue-500 rounded-full"
                              style={{ width: `${(value / 5) * 100}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium text-gray-900">{value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Benefits & Perks</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedCompany.benefits.map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                        <Shield className="w-4 h-4 text-green-500" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Recent News */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Recent News</h3>
                <div className="space-y-2">
                  {selectedCompany.recentNews.map((news, index) => (
                    <div key={index} className="flex items-start space-x-2 p-3 bg-gray-50 rounded-lg">
                      <Activity className="w-4 h-4 text-blue-500 mt-0.5" />
                      <span className="text-sm text-gray-700">{news}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-8 py-16">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 border border-blue-200 rounded-full mb-6">
              <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                {viewMode === 'jobs' ? `${jobListings.length} jobs available` :
                 viewMode === 'companies' ? `${companies.length} companies` :
                 `${employees.length} professionals`}
              </span>
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-6">
              {viewMode === 'jobs' ? 'Find Your Dream Job' : 
               viewMode === 'companies' ? 'Explore Top Companies' : 'Connect & Network'}
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              {viewMode === 'jobs' ? 'Discover career opportunities with deep company insights, team connections, and AI-powered matching' :
               viewMode === 'companies' ? 'Get insider access to company culture, active projects, and team dynamics before you apply' :
               'Build meaningful professional relationships with industry experts and potential colleagues'}
            </p>
          </div>

          {/* View Mode Tabs */}
          <div className="flex justify-center mb-10">
            <div className="flex items-center space-x-2 bg-slate-100/80 p-2 rounded-2xl border border-slate-200 backdrop-blur-sm">
              <button
                onClick={() => setViewMode('jobs')}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  viewMode === 'jobs' 
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg shadow-blue-500/25' 
                    : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Briefcase className="w-4 h-4" />
                  <span>Jobs</span>
                </div>
              </button>
              <button
                onClick={() => setViewMode('companies')}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  viewMode === 'companies' 
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25' 
                    : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Building2 className="w-4 h-4" />
                  <span>Companies</span>
                </div>
              </button>
              <button
                onClick={() => setViewMode('people')}
                className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  viewMode === 'people' 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/25' 
                    : 'text-slate-600 hover:text-slate-800 hover:bg-white/50'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Network className="w-4 h-4" />
                  <span>People</span>
                </div>
              </button>
            </div>
          </div>

          {/* Search and Filters */}
          <div className="flex items-center space-x-4 mb-8">
            <div className="relative flex-1 max-w-3xl mx-auto">
              <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder={
                  viewMode === 'jobs' ? 'Search jobs by title, company, or skills...' :
                  viewMode === 'companies' ? 'Search companies by name, industry, or technology...' :
                  'Search people by name, role, or skills...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-5 bg-white/90 backdrop-blur-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-300 text-lg placeholder-slate-400 shadow-sm"
              />
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex justify-center">
            <div className="flex items-center space-x-3 overflow-x-auto">
              {viewMode === 'jobs' && ['🏠 Remote', '💰 $120K+', '⭐ Senior Level', '🚀 Tech Companies', '⏰ Full-time'].map((filter) => (
                <button
                  key={filter}
                  className="px-5 py-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl hover:border-blue-300 hover:bg-blue-50 hover:shadow-md transition-all duration-200 text-sm whitespace-nowrap font-medium text-slate-700 hover:text-blue-700"
                >
                  {filter}
                </button>
              ))}
              {viewMode === 'companies' && ['💻 Tech', '🎯 Startup', '🏢 Fortune 500', '🌍 Remote-First', '🤖 AI/ML'].map((filter) => (
                <button
                  key={filter}
                  className="px-5 py-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-md transition-all duration-200 text-sm whitespace-nowrap font-medium text-slate-700 hover:text-emerald-700"
                >
                  {filter}
                </button>
              ))}
              {viewMode === 'people' && ['🤝 Mutual Connections', '🏢 Same Company', '👨‍💼 Similar Role', '💬 Open to Chat', '📢 Hiring'].map((filter) => (
                <button
                  key={filter}
                  className="px-5 py-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-xl hover:border-purple-300 hover:bg-purple-50 hover:shadow-md transition-all duration-200 text-sm whitespace-nowrap font-medium text-slate-700 hover:text-purple-700"
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content based on view mode */}
      <div className="max-w-7xl mx-auto px-8 py-12">
        {viewMode === 'jobs' && renderJobsView()}
        {viewMode === 'companies' && renderCompaniesView()}
        {viewMode === 'people' && renderPeopleView()}

        {/* Load More */}
        <div className="mt-16 text-center">
          <button className="px-10 py-5 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-2xl hover:from-slate-900 hover:to-black transition-all duration-200 shadow-lg shadow-slate-500/25 hover:shadow-xl hover:shadow-slate-500/30 font-semibold text-lg">
            Load More {viewMode === 'jobs' ? 'Jobs' : viewMode === 'companies' ? 'Companies' : 'People'} ✨
          </button>
        </div>
      </div>
    </div>
  )
}

export default JobBoard