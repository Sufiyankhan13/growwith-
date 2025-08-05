import { useState, useEffect } from 'react'
import { 
  Briefcase, 
  Users, 
  Award, 
  Search, 
  Calendar,
  TrendingUp,
  LogOut,
  User,
  Star,
  CheckCircle,
  Brain,
  Target,
  Rocket,
  Bell,
  Settings,
  Zap,
  Clock,
  ArrowUpRight,
  ArrowDownRight,
  ChevronRight,
  Play,
  Trophy,
  Lightbulb,
  BarChart3,
  Sparkles,
  BookOpen,
  MessageCircle,
  Eye,
  Bookmark,
  Plus,
  TrendingDown,
  DollarSign,
  MapPin,
  Building,
  GraduationCap,
  Shield,
  Wifi
} from 'lucide-react'
import DashboardNav from './DashboardNav'
import ExpertList from './ExpertList'
import InterviewScheduling from './InterviewScheduling'
import RejectionFeedback from './RejectionFeedback'
import ResourceCenter from './ResourceCenter'
import ExpertDashboard from './ExpertDashboard'
import GettingStarted from './GettingStarted'
import NetworkHub from './NetworkHub'
import JobBoard from './JobBoard'

const Dashboard = ({ user, onLogout, onNavigateHome }) => {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [showGettingStarted, setShowGettingStarted] = useState(true)

  const jobseekerFeatures = [
    {
      title: 'Interview Preparation',
      description: 'AI-powered mock interviews and feedback',
      icon: Target,
      href: '/interviews',
      stats: '94% Success Rate',
      action: 'Start Practice',
      premium: false
    },
    {
      title: 'Job Matching',
      description: 'Personalized job recommendations',
      icon: Briefcase,
      href: '/jobs',
      stats: '1,247 Active',
      action: 'View Jobs',
      premium: false
    },
    {
      title: 'Expert Network',
      description: 'Connect with industry professionals',
      icon: Users,
      href: '/experts',
      stats: '500+ Experts',
      action: 'Find Mentor',
      premium: true
    },
    {
      title: 'Salary Insights',
      description: 'Market data and negotiation tips',
      icon: DollarSign,
      href: '/salary',
      stats: '$15K Avg Boost',
      action: 'Get Report',
      premium: true
    }
  ]

  const expertFeatures = [
    {
      title: 'Interview Sessions',
      description: 'Manage your scheduled mock interviews',
      icon: Calendar,
      href: '/interviews',
      stats: '47 This Month',
      action: 'View Schedule',
      premium: false
    },
    {
      title: 'Client Management',
      description: 'Track and manage your clients',
      icon: Users,
      href: '/clients',
      stats: '23 Active',
      action: 'View Clients',
      premium: false
    },
    {
      title: 'Earnings Overview',
      description: 'Track your monthly revenue',
      icon: DollarSign,
      href: '/earnings',
      stats: '$8,450/mo',
      action: 'View Details',
      premium: false
    }
  ]

  const getUserFeatures = () => {
    return user?.userType === 'expert' ? expertFeatures : jobseekerFeatures
  }

  const getUserStats = () => {
    if (user?.userType === 'expert') {
      return [
        { 
          label: 'Monthly Revenue', 
          value: '$8,450', 
          icon: DollarSign, 
          change: '+$2,100',
          changeType: 'positive',
          description: 'Total earnings this month'
        },
        { 
          label: 'Active Sessions', 
          value: '47', 
          icon: Calendar, 
          change: '+12',
          changeType: 'positive',
          description: 'Scheduled interviews'
        },
        { 
          label: 'Success Rate', 
          value: '94%', 
          icon: CheckCircle, 
          change: '+8%',
          changeType: 'positive',
          description: 'Client satisfaction'
        }
      ]
    } else {
      return [
        { 
          label: 'Market Value', 
          value: '$127K', 
          icon: DollarSign, 
          change: '+$18K',
          changeType: 'positive',
          description: 'Estimated salary potential'
        },
        { 
          label: 'Interview Success', 
          value: '89%', 
          icon: Target, 
          change: '+24%',
          changeType: 'positive',
          description: 'Final round success rate'
        },
        { 
          label: 'Active Opportunities', 
          value: '1,247', 
          icon: Briefcase, 
          change: '+89',
          changeType: 'positive',
          description: 'Matching job openings'
        }
      ]
    }
  }

  const getUserGreeting = () => {
    const hour = new Date().getHours()
    let greeting = 'Good morning'
    if (hour >= 12 && hour < 17) greeting = 'Good afternoon'
    else if (hour >= 17) greeting = 'Good evening'
    
    return `${greeting}, ${user?.name || 'User'}!`
  }

  const handleNavigate = (page) => {
    setCurrentPage(page)
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'experts':
        return <ExpertList />
      case 'interviews':
        return <InterviewScheduling />
      case 'feedback':
        return <RejectionFeedback />
      case 'resources':
        return <ResourceCenter />
      case 'earnings':
        return <ExpertDashboard />
      case 'profile':
        return <ExpertDashboard />
      case 'network':
        return <NetworkHub />
      case 'jobs':
        return <JobBoard />
      case 'salary':
        return <NetworkHub />
      case 'clients':
        return <NetworkHub />
      default:
        return (
          <div className="p-8 min-h-screen">
            {/* Clean Header Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent mb-3">
                    {getUserGreeting()}
                  </h1>
                  <p className="text-xl text-slate-600">
                    Track your career progress and discover new opportunities
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <button className="p-3 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all duration-200">
                      <Bell className="w-5 h-5" />
                    </button>
                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                      <span className="text-white text-xs font-bold">3</span>
                    </div>
                  </div>
                  <button className="p-3 text-slate-500 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-200">
                    <Settings className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              {/* Status Bar */}
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>All systems operational</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4" />
                  <span>Last updated 2 minutes ago</span>
                </div>
              </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {getUserStats().map((stat, index) => {
                const Icon = stat.icon
                const isPositive = stat.changeType === 'positive'
                return (
                  <div 
                    key={index} 
                    className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-2 bg-gray-100 rounded-lg">
                        <Icon className="w-5 h-5 text-gray-700" />
                      </div>
                      <div className={`flex items-center space-x-1 text-sm ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                        {isPositive ? (
                          <ArrowUpRight className="w-4 h-4" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4" />
                        )}
                        <span className="font-medium">{stat.change}</span>
                      </div>
                    </div>
                    
                    <div className="space-y-1 mb-3">
                      <div className="flex items-baseline space-x-1">
                        <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                        {stat.suffix && <span className="text-lg text-gray-500">{stat.suffix}</span>}
                      </div>
                      <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                    </div>
                    
                    <p className="text-xs text-gray-500 leading-relaxed">{stat.description}</p>
                  </div>
                )
              })}
            </div>

            {/* Clean Services Section */}
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-1">
                    Your Tools
                  </h2>
                  <p className="text-gray-600 text-sm">Access your career development resources</p>
                </div>
                <button className="flex items-center space-x-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm">
                  <span>View All</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {getUserFeatures().map((feature, index) => {
                  const Icon = feature.icon
                  return (
                    <div 
                      key={index} 
                      className="group bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all cursor-pointer"
                      onClick={() => handleNavigate(feature.href.split('/')[1])}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-2 bg-gray-100 rounded-lg group-hover:bg-gray-200 transition-colors">
                          <Icon className="w-5 h-5 text-gray-700" />
                        </div>
                        {feature.premium && (
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-medium">
                            Pro
                          </span>
                        )}
                      </div>
                      
                      <div className="space-y-2 mb-4">
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {feature.title}
                        </h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                      </div>
                      
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500">{feature.stats}</span>
                        <div className="flex items-center space-x-1 text-gray-400 group-hover:text-gray-600 transition-colors">
                          <span>{feature.action}</span>
                          <ChevronRight className="w-3 h-3" />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Quick Insight */}
            <div className="bg-blue-50 rounded-xl p-4 mb-8 border border-blue-200">
              <div className="flex items-start space-x-3">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Lightbulb className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-blue-900 mb-1">Career Insight</h3>
                  <p className="text-sm text-blue-800">
                    {user?.userType === 'expert' 
                      ? "Your success rate is above average. Consider increasing your rates." 
                      : "Market demand is high in your field. Good time to explore new opportunities."
                    }
                  </p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl p-6 border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="font-semibold text-gray-900">Recent Activity</h2>
                  <p className="text-gray-600 text-sm">Your latest platform interactions</p>
                </div>
                <button className="text-gray-500 hover:text-gray-700 text-sm">
                  View All
                </button>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-gray-900">Interview session completed</span>
                  <span className="text-gray-500 ml-auto">2 hours ago</span>
                </div>
                
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-900">Profile updated</span>
                  <span className="text-gray-500 ml-auto">1 day ago</span>
                </div>
                
                <div className="flex items-center space-x-3 text-sm">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-900">New opportunity matched</span>
                  <span className="text-gray-500 ml-auto">2 days ago</span>
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  console.log('Dashboard rendering with user:', user)
  console.log('Current page:', currentPage)

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Sidebar Navigation */}
      <DashboardNav 
        user={user} 
        onNavigate={handleNavigate} 
        currentPage={currentPage}
      />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Header */}
        <div className="bg-white shadow-lg border-b border-gray-200 px-8 py-6">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900 capitalize">
              {currentPage === 'dashboard' ? 'Command Center' : currentPage.replace('-', ' ')}
            </h1>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onNavigateHome && onNavigateHome('home')}
                className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
              >
                <span className="text-sm font-medium">Home</span>
              </button>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 text-gray-500 hover:text-gray-700 p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm font-medium">Sign Out</span>
              </button>
            </div>
          </div>
        </div>

        {/* Page Content */}
        <div className="flex-1 overflow-auto">
          {renderPage()}
        </div>
      </div>
      
      {/* Getting Started Modal */}
      {showGettingStarted && (
        <GettingStarted 
          onClose={() => setShowGettingStarted(false)}
          userType={user?.userType}
        />
      )}
    </div>
  )
}

export default Dashboard