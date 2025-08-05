import { useState } from 'react'
import { 
  Home, 
  Calendar, 
  TrendingUp,
  User,
  Settings,
  BookOpen,
  Menu,
  X,
  Bell,
  Search,
  MessageCircle,
  Award,
  ChevronRight,
  BarChart3,
  Target,
  Sparkles,
  Users,
  Briefcase,
  DollarSign
} from 'lucide-react'

const DashboardNav = ({ user, onNavigate, currentPage }) => {
  const [isCollapsed, setIsCollapsed] = useState(false)

  // Simplified, professional navigation for investors
  const getNavItems = () => {
    switch (user?.userType) {
      case 'expert':
        return [
          { 
            id: 'dashboard', 
            label: 'Overview', 
            icon: Home, 
            description: 'Performance metrics',
            gradient: 'from-blue-600 to-blue-700'
          },
          { 
            id: 'interviews', 
            label: 'Sessions', 
            icon: Calendar, 
            description: 'Manage interviews',
            gradient: 'from-emerald-600 to-emerald-700'
          },
          { 
            id: 'network', 
            label: 'Network', 
            icon: Users, 
            description: 'Professional connections',
            gradient: 'from-purple-600 to-purple-700'
          },
          { 
            id: 'earnings', 
            label: 'Revenue', 
            icon: TrendingUp, 
            description: 'Track earnings',
            gradient: 'from-violet-600 to-violet-700'
          }
        ]
      default: // jobseeker
        return [
          { 
            id: 'dashboard', 
            label: 'Overview', 
            icon: Home, 
            description: 'Your progress',
            gradient: 'from-blue-600 to-blue-700'
          },
          { 
            id: 'jobs', 
            label: 'Jobs', 
            icon: Briefcase, 
            description: 'Find opportunities',
            gradient: 'from-emerald-600 to-emerald-700'
          },
          { 
            id: 'network', 
            label: 'Network', 
            icon: Users, 
            description: 'Connect with professionals',
            gradient: 'from-purple-600 to-purple-700'
          },
          { 
            id: 'interviews', 
            label: 'Interviews', 
            icon: Calendar, 
            description: 'Practice sessions',
            gradient: 'from-violet-600 to-violet-700'
          }
        ]
    }
  }

  const navItems = getNavItems()

  return (
    <div className={`bg-white shadow-2xl border-r border-gray-100 ${isCollapsed ? 'w-20' : 'w-80'} transition-all duration-700 min-h-screen relative overflow-hidden`}>
      {/* Premium Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-blue-50/30"></div>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100/20 to-purple-100/20 rounded-full -mr-16 -mt-16"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-emerald-100/20 to-teal-100/20 rounded-full -ml-12 -mb-12"></div>
      
      <div className="relative z-10 p-6">
        {/* Premium Header */}
        <div className="flex items-center justify-between mb-10">
          {!isCollapsed && (
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-blue-700 rounded-2xl flex items-center justify-center shadow-xl">
                  <span className="text-white font-black text-2xl">G</span>
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white animate-pulse"></div>
              </div>
              <div>
                <h1 className="text-2xl font-black text-transparent bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text">
                  GrowWith
                </h1>
                <p className="text-sm text-gray-500 font-medium">Enterprise Platform</p>
              </div>
            </div>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="p-3 rounded-2xl bg-gradient-to-r from-gray-100 to-gray-50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-gray-200/50"
          >
            {isCollapsed ? (
              <Menu className="w-5 h-5 text-gray-700" />
            ) : (
              <X className="w-5 h-5 text-gray-700" />
            )}
          </button>
        </div>

        {/* Premium User Profile */}
        {!isCollapsed && (
          <div className="mb-10 p-6 bg-gradient-to-r from-white/80 to-gray-50/80 backdrop-blur-xl rounded-3xl border border-gray-200/50 shadow-xl">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                  {user?.userType === 'expert' ? (
                    <Award className="w-8 h-8 text-white" />
                  ) : (
                    <User className="w-8 h-8 text-white" />
                  )}
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-3 border-white flex items-center justify-center">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">{user?.name || 'Professional User'}</h3>
                <p className="text-sm text-gray-600 font-medium capitalize mb-2">
                  {user?.userType === 'expert' ? 'Interview Expert' : 'Career Growth Member'}
                </p>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-xs text-green-600 font-semibold">Active Now</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <BarChart3 className="w-3 h-3 text-blue-600" />
                    <span className="text-xs text-blue-600 font-semibold">Pro Plan</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Collapsed User Avatar */}
        {isCollapsed && (
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-xl">
                {user?.userType === 'expert' ? (
                  <Award className="w-7 h-7 text-white" />
                ) : (
                  <User className="w-7 h-7 text-white" />
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
            </div>
          </div>
        )}

        {/* Premium Navigation */}
        <nav className="space-y-3">
          {navItems.map((item, index) => {
            const Icon = item.icon
            const isActive = currentPage === item.id
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full group relative transition-all duration-500 ${
                  isActive ? 'transform scale-105' : 'hover:transform hover:scale-102'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`flex items-center space-x-4 p-4 rounded-2xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-gradient-to-r from-white to-gray-50 shadow-xl border border-gray-200/50' 
                    : 'hover:bg-white/50 hover:shadow-lg'
                }`}>
                  <div className={`relative w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? `bg-gradient-to-r ${item.gradient} shadow-lg` 
                      : 'bg-gray-100 group-hover:bg-gray-200'
                  }`}>
                    <Icon className={`w-6 h-6 transition-all duration-300 ${
                      isActive ? 'text-white' : 'text-gray-600 group-hover:text-gray-700'
                    }`} />
                    {isActive && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-white animate-pulse"></div>
                    )}
                  </div>
                  {!isCollapsed && (
                    <div className="flex-1 text-left">
                      <h4 className={`font-bold text-lg transition-all duration-300 ${
                        isActive ? 'text-gray-900' : 'text-gray-700 group-hover:text-gray-900'
                      }`}>
                        {item.label}
                      </h4>
                      <p className={`text-sm transition-all duration-300 ${
                        isActive ? 'text-gray-600' : 'text-gray-500 group-hover:text-gray-600'
                      }`}>
                        {item.description}
                      </p>
                    </div>
                  )}
                  {!isCollapsed && (
                    <ChevronRight className={`w-5 h-5 transition-all duration-300 ${
                      isActive ? 'text-gray-400 transform rotate-90' : 'text-gray-300 group-hover:text-gray-400'
                    }`} />
                  )}
                </div>
              </button>
            )
          })}
        </nav>

        {/* Premium Quick Stats */}
        {!isCollapsed && (
          <div className="mt-10 p-6 bg-gradient-to-r from-emerald-50/80 to-teal-50/80 backdrop-blur-xl rounded-3xl border border-emerald-200/30 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-900 flex items-center">
                <Target className="w-5 h-5 mr-2 text-emerald-600" />
                Quick Stats
              </h3>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-black text-emerald-600">94%</div>
                <div className="text-xs text-gray-600 font-medium">Success Rate</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-black text-blue-600">2.4k</div>
                <div className="text-xs text-gray-600 font-medium">Sessions</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Premium Bottom Status */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        {!isCollapsed && (
          <div className="p-4 bg-gradient-to-r from-white/90 to-gray-50/90 backdrop-blur-xl rounded-2xl border border-gray-200/50 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-lg"></div>
                <span className="text-sm text-gray-700 font-semibold">All Systems Operational</span>
              </div>
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-gray-500" />
                <span className="text-xs text-gray-500 font-medium">Live</span>
              </div>
            </div>
          </div>
        )}
        {isCollapsed && (
          <div className="flex justify-center">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default DashboardNav 