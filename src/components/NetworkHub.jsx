import { useState } from 'react'
import { 
  Users, 
  Search, 
  MessageCircle, 
  UserPlus, 
  UserCheck,
  Filter,
  MapPin,
  Building,
  Star,
  ChevronRight,
  Send,
  X,
  Briefcase,
  GraduationCap,
  Award,
  TrendingUp,
  Eye,
  Calendar,
  Clock
} from 'lucide-react'

const NetworkHub = () => {
  const [activeTab, setActiveTab] = useState('discover')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedUser, setSelectedUser] = useState(null)
  const [showFilters, setShowFilters] = useState(false)
  const [messageText, setMessageText] = useState('')

  // Mock data for professional network
  const suggestedConnections = [
    {
      id: 1,
      name: 'Sarah Chen',
      title: 'Senior Software Engineer',
      company: 'Google',
      location: 'San Francisco, CA',
      avatar: 'SC',
      mutualConnections: 12,
      skills: ['React', 'Node.js', 'Python'],
      experience: '5 years',
      education: 'Stanford University',
      matchScore: 95,
      isOnline: true,
      lastActive: '2 hours ago',
      bio: 'Passionate about building scalable web applications and mentoring junior developers.'
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      title: 'Product Manager',
      company: 'Microsoft',
      location: 'Seattle, WA',
      avatar: 'MR',
      mutualConnections: 8,
      skills: ['Product Strategy', 'Data Analysis', 'Agile'],
      experience: '7 years',
      education: 'MIT',
      matchScore: 89,
      isOnline: false,
      lastActive: '1 day ago',
      bio: 'Leading product teams to build innovative solutions that impact millions of users.'
    },
    {
      id: 3,
      name: 'Emily Johnson',
      title: 'UX Design Lead',
      company: 'Airbnb',
      location: 'Austin, TX',
      avatar: 'EJ',
      mutualConnections: 15,
      skills: ['UI/UX Design', 'Figma', 'User Research'],
      experience: '6 years',
      education: 'RISD',
      matchScore: 92,
      isOnline: true,
      lastActive: '30 minutes ago',
      bio: 'Creating user-centric designs that solve real problems and drive business growth.'
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'Data Scientist',
      company: 'Netflix',
      location: 'Los Angeles, CA',
      avatar: 'DK',
      mutualConnections: 6,
      skills: ['Machine Learning', 'Python', 'SQL'],
      experience: '4 years',
      education: 'UC Berkeley',
      matchScore: 87,
      isOnline: true,
      lastActive: '1 hour ago',
      bio: 'Leveraging data to drive content recommendations and business insights.'
    }
  ]

  const myConnections = [
    {
      id: 5,
      name: 'Jessica Park',
      title: 'Engineering Manager',
      company: 'Stripe',
      location: 'New York, NY',
      avatar: 'JP',
      connectionDate: '2023-10-15',
      lastInteraction: '1 week ago',
      status: 'connected'
    },
    {
      id: 6,
      name: 'Alex Thompson',
      title: 'Frontend Developer',
      company: 'Shopify',
      location: 'Toronto, ON',
      avatar: 'AT',
      connectionDate: '2023-09-22',
      lastInteraction: '3 days ago',
      status: 'connected'
    }
  ]

  const recentActivity = [
    {
      id: 1,
      type: 'connection',
      user: 'Sarah Chen',
      action: 'accepted your connection request',
      time: '2 hours ago'
    },
    {
      id: 2,
      type: 'message',
      user: 'Michael Rodriguez',
      action: 'sent you a message',
      time: '1 day ago'
    },
    {
      id: 3,
      type: 'profile_view',
      user: 'Emily Johnson',
      action: 'viewed your profile',
      time: '2 days ago'
    }
  ]

  const handleConnect = (userId) => {
    // Handle connection logic
    console.log('Connecting with user:', userId)
  }

  const handleSendMessage = (userId) => {
    if (messageText.trim()) {
      console.log('Sending message to:', userId, messageText)
      setMessageText('')
      setSelectedUser(null)
    }
  }

  const tabs = [
    { id: 'discover', label: 'Discover', count: suggestedConnections.length },
    { id: 'connections', label: 'My Network', count: myConnections.length },
    { id: 'activity', label: 'Activity', count: recentActivity.length }
  ]

  const renderUserCard = (user, isConnection = false) => (
    <div key={user.id} className="bg-white rounded-xl p-6 border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-4">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              {user.avatar}
            </div>
            {user.isOnline && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
            )}
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">{user.name}</h3>
            <p className="text-gray-600 text-sm mb-1">{user.title}</p>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <Building className="w-4 h-4" />
              <span>{user.company}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
              <MapPin className="w-4 h-4" />
              <span>{user.location}</span>
            </div>
          </div>
        </div>
        
        {!isConnection && user.matchScore && (
          <div className="text-right">
            <div className="flex items-center space-x-1 text-sm text-green-600 mb-1">
              <Star className="w-4 h-4" />
              <span>{user.matchScore}% match</span>
            </div>
            <p className="text-xs text-gray-500">{user.mutualConnections} mutual</p>
          </div>
        )}
      </div>

      {user.bio && (
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">{user.bio}</p>
      )}

      {user.skills && (
        <div className="flex flex-wrap gap-2 mb-4">
          {user.skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-medium">
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4 text-sm text-gray-500">
          {user.experience && (
            <div className="flex items-center space-x-1">
              <Briefcase className="w-4 h-4" />
              <span>{user.experience}</span>
            </div>
          )}
          {user.education && (
            <div className="flex items-center space-x-1">
              <GraduationCap className="w-4 h-4" />
              <span>{user.education}</span>
            </div>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          {!isConnection ? (
            <>
              <button
                onClick={() => setSelectedUser(user)}
                className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleConnect(user.id)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <UserPlus className="w-4 h-4" />
                <span>Connect</span>
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <MessageCircle className="w-4 h-4" />
              </button>
              <div className="flex items-center space-x-1 text-green-600 text-sm">
                <UserCheck className="w-4 h-4" />
                <span>Connected</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">Professional Network</h1>
            <p className="text-gray-600">Connect with industry professionals and grow your career network</p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-colors text-sm"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search professionals by name, company, or skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-8">
        <div className="flex space-x-1 bg-gray-100 rounded-lg p-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>{tab.label}</span>
              <span className={`px-2 py-1 rounded-full text-xs ${
                activeTab === tab.id ? 'bg-gray-100 text-gray-600' : 'bg-gray-200 text-gray-500'
              }`}>
                {tab.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6">
        {activeTab === 'discover' && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Suggested Connections</h2>
              <p className="text-sm text-gray-500">Based on your profile and interests</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {suggestedConnections.map((user) => renderUserCard(user))}
            </div>
          </>
        )}

        {activeTab === 'connections' && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">My Network</h2>
              <p className="text-sm text-gray-500">{myConnections.length} connections</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {myConnections.map((user) => renderUserCard(user, true))}
            </div>
          </>
        )}

        {activeTab === 'activity' && (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
              <button className="text-sm text-blue-600 hover:text-blue-700">View All</button>
            </div>
            <div className="bg-white rounded-xl border border-gray-200">
              {recentActivity.map((activity, index) => (
                <div key={activity.id} className={`p-6 ${index !== recentActivity.length - 1 ? 'border-b border-gray-100' : ''}`}>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {activity.user.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900">
                        <span className="font-medium">{activity.user}</span> {activity.action}
                      </p>
                      <p className="text-gray-500 text-sm mt-1">{activity.time}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {activity.type === 'connection' && <UserPlus className="w-5 h-5 text-green-600" />}
                      {activity.type === 'message' && <MessageCircle className="w-5 h-5 text-blue-600" />}
                      {activity.type === 'profile_view' && <Eye className="w-5 h-5 text-purple-600" />}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Message Modal */}
      {selectedUser && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Send Message</h3>
              <button
                onClick={() => setSelectedUser(null)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="flex items-center space-x-3 mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
                {selectedUser.avatar}
              </div>
              <div>
                <p className="font-medium text-gray-900">{selectedUser.name}</p>
                <p className="text-gray-600 text-sm">{selectedUser.title}</p>
              </div>
            </div>

            <textarea
              value={messageText}
              onChange={(e) => setMessageText(e.target.value)}
              placeholder="Write your message..."
              className="w-full p-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              rows={4}
            />

            <div className="flex items-center justify-end space-x-3 mt-4">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => handleSendMessage(selectedUser.id)}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Send className="w-4 h-4" />
                <span>Send</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default NetworkHub