import { useState } from 'react'
import { 
  Search, 
  BookOpen, 
  Video, 
  FileText, 
  Download, 
  Star, 
  Clock, 
  Users, 
  Play, 
  Filter,
  TrendingUp,
  Award,
  Lightbulb,
  Target,
  CheckCircle,
  ArrowRight,
  Bookmark,
  Share2,
  Target as TargetIcon,
  Brain,
  Mic,
  FileText as FileTextIcon,
  Zap
} from 'lucide-react'
import LearningPath from './LearningPath'
import AIInterviewAssistant from './AIInterviewAssistant'
import AIResumeAnalyzer from './AIResumeAnalyzer'
import AISkillGapAnalyzer from './AISkillGapAnalyzer'
import Breadcrumb from './Breadcrumb'

const ResourceCenter = () => {
  const [activeTab, setActiveTab] = useState('overview')
  const [activeTool, setActiveTool] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedType, setSelectedType] = useState('all')
  const [selectedExpertise, setSelectedExpertise] = useState('all')

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BookOpen },
    { id: 'ai-tools', label: 'AI Tools', icon: Brain },
    { id: 'learning-paths', label: 'Learning Paths', icon: TargetIcon },
    { id: 'resources', label: 'Resources', icon: Award }
  ]

  const aiTools = [
    {
      id: 'interview-assistant',
      title: 'AI Interview Assistant',
      description: 'Practice interviews with AI-powered feedback and real-time analysis',
      icon: Mic,
      color: 'blue',
      component: AIInterviewAssistant
    },
    {
      id: 'resume-analyzer',
      title: 'AI Resume Analyzer',
      description: 'Get AI-powered feedback and optimization suggestions for your resume',
      icon: FileTextIcon,
      color: 'green',
      component: AIResumeAnalyzer
    },
    {
      id: 'skill-gap-analyzer',
      title: 'AI Skill Gap Analyzer',
      description: 'Identify skill gaps and get personalized learning recommendations',
      icon: Brain,
      color: 'purple',
      component: AISkillGapAnalyzer
    }
  ]

  const categories = [
    { id: 'all', label: 'All Resources', icon: BookOpen },
    { id: 'interview-prep', label: 'Interview Prep', icon: Target },
    { id: 'career-growth', label: 'Career Growth', icon: TrendingUp },
    { id: 'technical-skills', label: 'Technical Skills', icon: Award },
    { id: 'soft-skills', label: 'Soft Skills', icon: Users },
    { id: 'industry-insights', label: 'Industry Insights', icon: Lightbulb }
  ]

  const resourceTypes = [
    { id: 'all', label: 'All Types' },
    { id: 'video', label: 'Videos' },
    { id: 'article', label: 'Articles' },
    { id: 'template', label: 'Templates' },
    { id: 'guide', label: 'Guides' },
    { id: 'worksheet', label: 'Worksheets' }
  ]

  const expertiseAreas = [
    { id: 'all', label: 'All Areas' },
    { id: 'frontend', label: 'Frontend Development' },
    { id: 'backend', label: 'Backend Development' },
    { id: 'data-science', label: 'Data Science' },
    { id: 'ux-design', label: 'UX/UI Design' },
    { id: 'devops', label: 'DevOps' },
    { id: 'product-management', label: 'Product Management' },
    { id: 'mobile-development', label: 'Mobile Development' }
  ]

  // Sample resources data
  const resources = [
    {
      id: 1,
      title: "Complete Frontend Interview Guide 2024",
      description: "Comprehensive guide covering React, TypeScript, and modern frontend technologies. Includes 50+ common interview questions with detailed answers.",
      category: "interview-prep",
      type: "guide",
      expertise: "frontend",
      rating: 4.9,
      reviews: 234,
      duration: "2 hours",
      downloads: 1540,
      isPremium: true,
      tags: ["React", "TypeScript", "JavaScript", "Interview"],
      author: "Sarah Johnson",
      authorTitle: "Senior Frontend Developer",
      thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&h=250&fit=crop",
      featured: true
    },
    {
      id: 2,
      title: "System Design Interview Masterclass",
      description: "Learn how to approach system design interviews with real-world examples. Covers scalability, performance, and architectural patterns.",
      category: "technical-skills",
      type: "video",
      expertise: "backend",
      rating: 4.8,
      reviews: 189,
      duration: "3.5 hours",
      downloads: 892,
      isPremium: true,
      tags: ["System Design", "Architecture", "Scalability", "Performance"],
      author: "Michael Chen",
      authorTitle: "Senior Software Architect",
      thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400&h=250&fit=crop",
      featured: true
    },
    {
      id: 3,
      title: "Behavioral Interview Question Bank",
      description: "200+ behavioral questions with STAR method examples. Perfect for preparing for leadership and management roles.",
      category: "interview-prep",
      type: "template",
      expertise: "all",
      rating: 4.7,
      reviews: 456,
      duration: "45 min",
      downloads: 2100,
      isPremium: false,
      tags: ["Behavioral", "STAR Method", "Leadership", "Management"],
      author: "Lisa Thompson",
      authorTitle: "Product Manager",
      thumbnail: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "Data Science Portfolio Building Guide",
      description: "Step-by-step guide to building an impressive data science portfolio. Includes project ideas and GitHub best practices.",
      category: "career-growth",
      type: "article",
      expertise: "data-science",
      rating: 4.6,
      reviews: 123,
      duration: "1.5 hours",
      downloads: 567,
      isPremium: false,
      tags: ["Portfolio", "GitHub", "Projects", "Data Science"],
      author: "David Kim",
      authorTitle: "Data Scientist",
      thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop"
    },
    {
      id: 5,
      title: "UX Design Interview Preparation Kit",
      description: "Complete toolkit for UX design interviews including portfolio review tips, design challenges, and case study frameworks.",
      category: "interview-prep",
      type: "worksheet",
      expertise: "ux-design",
      rating: 4.9,
      reviews: 178,
      duration: "2.5 hours",
      downloads: 734,
      isPremium: true,
      tags: ["UX Design", "Portfolio", "Case Study", "Design Challenges"],
      author: "Emily Rodriguez",
      authorTitle: "UX Design Lead",
      thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=250&fit=crop"
    },
    {
      id: 6,
      title: "Salary Negotiation Strategies",
      description: "Master the art of salary negotiation with proven strategies and scripts. Includes market research and counter-offer techniques.",
      category: "career-growth",
      type: "video",
      expertise: "all",
      rating: 4.8,
      reviews: 312,
      duration: "1 hour",
      downloads: 1456,
      isPremium: true,
      tags: ["Salary", "Negotiation", "Career", "Compensation"],
      author: "Alex Morgan",
      authorTitle: "Career Coach",
      thumbnail: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop"
    },
    {
      id: 7,
      title: "DevOps Interview Questions & Answers",
      description: "Comprehensive collection of DevOps interview questions covering Docker, Kubernetes, CI/CD, and cloud platforms.",
      category: "technical-skills",
      type: "guide",
      expertise: "devops",
      rating: 4.7,
      reviews: 89,
      duration: "1.8 hours",
      downloads: 423,
      isPremium: false,
      tags: ["DevOps", "Docker", "Kubernetes", "CI/CD"],
      author: "Chris Wilson",
      authorTitle: "DevOps Engineer",
      thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=250&fit=crop"
    },
    {
      id: 8,
      title: "Product Management Case Study Framework",
      description: "Structured approach to solving PM case studies. Includes frameworks for market sizing, prioritization, and metrics analysis.",
      category: "interview-prep",
      type: "template",
      expertise: "product-management",
      rating: 4.9,
      reviews: 267,
      duration: "2.2 hours",
      downloads: 891,
      isPremium: true,
      tags: ["Product Management", "Case Study", "Frameworks", "Metrics"],
      author: "Rachel Green",
      authorTitle: "Senior Product Manager",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    }
  ]

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory
    const matchesType = selectedType === 'all' || resource.type === selectedType
    const matchesExpertise = selectedExpertise === 'all' || resource.expertise === selectedExpertise
    return matchesSearch && matchesCategory && matchesType && matchesExpertise
  })

  const featuredResources = resources.filter(r => r.featured)

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Welcome to Smart Hub</h2>
              <p className="text-gray-600 mb-6">Your all-in-one destination for career growth, AI-powered tools, and learning resources</p>
            </div>

            {/* Quick Access Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              <div 
                className="card p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 border-blue-200"
                onClick={() => setActiveTab('ai-tools')}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Brain className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Tools</h3>
                <p className="text-gray-600 mb-4">Practice interviews, analyze resumes, and identify skill gaps with AI</p>
                <div className="flex items-center text-blue-600 font-medium text-sm">
                  <span>3 powerful tools</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>

              <div 
                className="card p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 border-green-200"
                onClick={() => setActiveTab('learning-paths')}
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <TargetIcon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Learning Paths</h3>
                <p className="text-gray-600 mb-4">Structured learning journeys to accelerate your career growth</p>
                <div className="flex items-center text-green-600 font-medium text-sm">
                  <span>5 curated paths</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>

              <div 
                className="card p-6 hover:shadow-lg transition-shadow cursor-pointer border-2 border-purple-200"
                onClick={() => setActiveTab('resources')}
              >
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Resources</h3>
                <p className="text-gray-600 mb-4">Curated articles, videos, templates, and guides from experts</p>
                <div className="flex items-center text-purple-600 font-medium text-sm">
                  <span>100+ resources</span>
                  <ArrowRight className="w-4 h-4 ml-2" />
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <Brain className="w-4 h-4 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">AI Interview Practice</p>
                    <p className="text-xs text-gray-600">Completed 2 practice sessions</p>
                  </div>
                  <span className="text-xs text-gray-500">2 hours ago</span>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                    <TargetIcon className="w-4 h-4 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">Frontend Development Path</p>
                    <p className="text-xs text-gray-600">Completed 3 of 8 modules</p>
                  </div>
                  <span className="text-xs text-gray-500">1 day ago</span>
                </div>
              </div>
            </div>
          </div>
        )
      case 'learning-paths':
        return (
          <div>
            <div className="p-8 pb-4">
              <Breadcrumb 
                items={[
                  { label: 'Smart Hub', onClick: () => setActiveTab('overview') },
                  { label: 'Learning Paths' }
                ]} 
              />
            </div>
            <LearningPath />
          </div>
        )
      case 'ai-tools':
        if (activeTool) {
          const ToolComponent = activeTool.component
          return (
            <div>
              <div className="p-8 pb-4">
                <Breadcrumb 
                  items={[
                    { label: 'Smart Hub', onClick: () => setActiveTab('overview') },
                    { label: 'AI Tools', onClick: () => setActiveTool(null) },
                    { label: activeTool.title }
                  ]} 
                />
              </div>
              <ToolComponent />
            </div>
          )
        }
        return (
          <div className="p-8">
            <Breadcrumb 
              items={[
                { label: 'Smart Hub', onClick: () => setActiveTab('overview') },
                { label: 'AI Tools' }
              ]} 
            />
            <h2 className="text-2xl font-bold text-gray-900 mb-6">AI-Powered Tools</h2>
            <p className="text-gray-600 mb-8">Leverage artificial intelligence to enhance your career development and interview preparation</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {aiTools.map((tool) => {
                const Icon = tool.icon
                return (
                  <div 
                    key={tool.id} 
                    className="card p-6 hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => setActiveTool(tool)}
                  >
                    <div className={`w-12 h-12 bg-${tool.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className={`w-6 h-6 text-${tool.color}-600`} />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{tool.title}</h3>
                    <p className="text-gray-600 mb-4">{tool.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">AI-Powered</span>
                      <button className="btn-primary text-sm flex items-center gap-2">
                        <Zap className="w-4 h-4" />
                        Launch Tool
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )
      case 'resources':
        return (
          <>
            {/* Header with Breadcrumb */}
            <div className="p-8 pb-4">
              <Breadcrumb 
                items={[
                  { label: 'Smart Hub', onClick: () => setActiveTab('overview') },
                  { label: 'Resources' }
                ]} 
              />
            </div>
            
            {/* Search and Filters */}
            <div className="px-8 mb-8">
              <div className="card p-6">
                <div className="flex flex-col lg:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                      <input
                        type="text"
                        placeholder="Search resources by title, description, or tags..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.label}</option>
                      ))}
                    </select>
                    <select
                      value={selectedType}
                      onChange={(e) => setSelectedType(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {resourceTypes.map(type => (
                        <option key={type.id} value={type.id}>{type.label}</option>
                      ))}
                    </select>
                    <select
                      value={selectedExpertise}
                      onChange={(e) => setSelectedExpertise(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      {expertiseAreas.map(area => (
                        <option key={area.id} value={area.id}>{area.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Resources */}
            {searchTerm === '' && selectedCategory === 'all' && selectedType === 'all' && selectedExpertise === 'all' && (
              <div className="px-8 mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Resources</h2>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {featuredResources.map((resource) => (
                    <div key={resource.id} className="card p-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">Featured</span>
                            {resource.isPremium && (
                              <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded">Premium</span>
                            )}
                          </div>
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{resource.title}</h3>
                          <p className="text-gray-600 mb-4">{resource.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 text-yellow-400 fill-current" />
                            <span>{resource.rating}</span>
                            <span>({resource.reviews})</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{resource.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Download className="w-4 h-4" />
                            <span>{resource.downloads}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {resource.tags.slice(0, 3).map((tag, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                              {tag}
                            </span>
                          ))}
                        </div>
                        <button className="btn-primary flex items-center gap-2">
                          <Play className="w-4 h-4" />
                          Access
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Results Count */}
            <div className="px-8 mb-6">
              <p className="text-gray-600">
                Showing {filteredResources.length} of {resources.length} resources
              </p>
            </div>

            {/* Resources Grid */}
            <div className="px-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <div key={resource.id} className="card p-6 hover:shadow-lg transition-shadow">
                  {/* Resource Type Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {resource.type === 'video' && <Video className="w-5 h-5 text-red-500" />}
                      {resource.type === 'article' && <FileText className="w-5 h-5 text-blue-500" />}
                      {resource.type === 'template' && <Download className="w-5 h-5 text-green-500" />}
                      {resource.type === 'guide' && <BookOpen className="w-5 h-5 text-purple-500" />}
                      {resource.type === 'worksheet' && <Target className="w-5 h-5 text-orange-500" />}
                      <span className="text-sm font-medium text-gray-600 capitalize">{resource.type}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {resource.isPremium && (
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded">Premium</span>
                      )}
                      <button className="text-gray-400 hover:text-gray-600">
                        <Bookmark className="w-4 h-4" />
                      </button>
                      <button className="text-gray-400 hover:text-gray-600">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Resource Content */}
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{resource.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{resource.description}</p>

                  {/* Author Info */}
                  <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium text-sm">
                        {resource.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{resource.author}</p>
                      <p className="text-xs text-gray-500">{resource.authorTitle}</p>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span>{resource.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>{resource.duration}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Download className="w-4 h-4" />
                        <span>{resource.downloads}</span>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {resource.tags.slice(0, 3).map((tag, index) => (
                      <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                        {tag}
                      </span>
                    ))}
                    {resource.tags.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                        +{resource.tags.length - 3} more
                      </span>
                    )}
                  </div>

                  {/* Action Button */}
                  <button className="w-full btn-primary flex items-center justify-center gap-2">
                    {resource.type === 'video' ? (
                      <>
                        <Play className="w-4 h-4" />
                        Watch Now
                      </>
                    ) : resource.type === 'template' || resource.type === 'worksheet' ? (
                      <>
                        <Download className="w-4 h-4" />
                        Download
                      </>
                    ) : (
                      <>
                        <ArrowRight className="w-4 h-4" />
                        Read More
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
            </div>

            {/* Empty State */}
            {filteredResources.length === 0 && (
              <div className="px-8 text-center py-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No resources found</h3>
                <p className="text-gray-600">Try adjusting your search criteria or filters</p>
              </div>
            )}
          </>
        )
    }
  }

  return (
    <div>
                     {/* Header */}
               <div className="p-8 pb-4">
                 <Breadcrumb 
                   items={[
                     { label: 'Smart Hub' }
                   ]} 
                 />
                 <h1 className="text-3xl font-bold text-gray-900 mb-2">Smart Hub</h1>
                 <p className="text-gray-600">Your intelligent workspace for career growth, AI-powered tools, and curated learning resources</p>
               </div>

      {/* Tabs */}
      <div className="px-8">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id)
                  setActiveTool(null)
                }}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {renderTabContent()}
      </div>
    </div>
  )
}

export default ResourceCenter 