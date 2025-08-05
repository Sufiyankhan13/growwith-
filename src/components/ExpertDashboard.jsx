import { useState } from 'react'
import { 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  Users, 
  Star, 
  Video, 
  FileText, 
  Settings,
  Plus,
  BarChart3,
  Clock,
  Award,
  MessageCircle,
  Download,
  Eye
} from 'lucide-react'

const ExpertDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'earnings', label: 'Earnings', icon: DollarSign },
    { id: 'bookings', label: 'Bookings', icon: Calendar },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'reviews', label: 'Reviews', icon: Star },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const earningsData = {
    thisMonth: 2840,
    lastMonth: 2150,
    totalEarnings: 15420,
    pendingPayout: 840,
    interviewsCompleted: 23,
    averageRating: 4.8,
    totalReviews: 67
  }

  const upcomingBookings = [
    {
      id: 1,
      clientName: 'John Smith',
      date: '2024-01-15',
      time: '14:00',
      duration: '60 min',
      type: 'Technical Interview',
      status: 'confirmed',
      amount: 120
    },
    {
      id: 2,
      clientName: 'Sarah Johnson',
      date: '2024-01-16',
      time: '10:00',
      duration: '45 min',
      type: 'Behavioral Interview',
      status: 'pending',
      amount: 90
    },
    {
      id: 3,
      clientName: 'Mike Chen',
      date: '2024-01-17',
      time: '16:00',
      duration: '90 min',
      type: 'System Design',
      status: 'confirmed',
      amount: 180
    }
  ]

  const contentItems = [
    {
      id: 1,
      title: 'Frontend Interview Masterclass',
      type: 'video',
      views: 1247,
      earnings: 450,
      status: 'published',
      date: '2024-01-10'
    },
    {
      id: 2,
      title: 'React Best Practices Guide',
      type: 'article',
      views: 892,
      earnings: 230,
      status: 'published',
      date: '2024-01-08'
    },
    {
      id: 3,
      title: 'System Design Interview Prep',
      type: 'template',
      downloads: 567,
      earnings: 180,
      status: 'draft',
      date: '2024-01-05'
    }
  ]

  const recentReviews = [
    {
      id: 1,
      clientName: 'Alex Thompson',
      rating: 5,
      comment: 'Excellent interview preparation! Sarah provided valuable insights and helped me understand my weaknesses.',
      date: '2024-01-12'
    },
    {
      id: 2,
      clientName: 'Lisa Wang',
      rating: 5,
      comment: 'Very knowledgeable and patient. Great feedback on my technical skills.',
      date: '2024-01-10'
    },
    {
      id: 3,
      clientName: 'David Kim',
      rating: 4,
      comment: 'Good session overall. Would have liked more time on system design questions.',
      date: '2024-01-08'
    }
  ]

  const renderTabContent = () => {
    switch (activeTab) {
      case 'earnings':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">This Month</p>
                    <p className="text-2xl font-bold text-gray-900">${earningsData.thisMonth}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-sm text-green-600">+32% from last month</span>
                </div>
              </div>
              
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Total Earnings</p>
                    <p className="text-2xl font-bold text-gray-900">${earningsData.totalEarnings}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Pending Payout</p>
                    <p className="text-2xl font-bold text-gray-900">${earningsData.pendingPayout}</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Clock className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </div>
              
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Interviews</p>
                    <p className="text-2xl font-bold text-gray-900">{earningsData.interviewsCompleted}</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Earnings History</h3>
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <p className="text-gray-500">Chart component will be integrated here</p>
              </div>
            </div>
          </div>
        )

      case 'bookings':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming Bookings</h3>
              <button className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Set Availability
              </button>
            </div>

            <div className="space-y-4">
              {upcomingBookings.map((booking) => (
                <div key={booking.id} className="card p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                        <Users className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{booking.clientName}</h4>
                        <p className="text-sm text-gray-600">{booking.type}</p>
                        <div className="flex items-center gap-4 mt-1">
                          <span className="text-sm text-gray-500">{booking.date} at {booking.time}</span>
                          <span className="text-sm text-gray-500">{booking.duration}</span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">${booking.amount}</p>
                      <span className={`px-2 py-1 text-xs rounded ${
                        booking.status === 'confirmed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'content':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">My Content</h3>
              <button className="btn-primary flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Create Content
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {contentItems.map((item) => (
                <div key={item.id} className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      {item.type === 'video' && <Video className="w-5 h-5 text-red-500" />}
                      {item.type === 'article' && <FileText className="w-5 h-5 text-blue-500" />}
                      {item.type === 'template' && <Download className="w-5 h-5 text-green-500" />}
                      <span className="text-sm font-medium text-gray-600 capitalize">{item.type}</span>
                    </div>
                    <span className={`px-2 py-1 text-xs rounded ${
                      item.status === 'published' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {item.status}
                    </span>
                  </div>

                  <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      {item.views && (
                        <div className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          <span>{item.views}</span>
                        </div>
                      )}
                      {item.downloads && (
                        <div className="flex items-center gap-1">
                          <Download className="w-4 h-4" />
                          <span>{item.downloads}</span>
                        </div>
                      )}
                    </div>
                    <p className="font-semibold text-green-600">${item.earnings}</p>
                  </div>

                  <div className="flex gap-2">
                    <button className="btn-secondary text-sm flex-1">Edit</button>
                    <button className="btn-primary text-sm flex-1">View</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )

      case 'reviews':
        return (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Reviews & Ratings</h3>
                <p className="text-gray-600">Average rating: {earningsData.averageRating}/5 ({earningsData.totalReviews} reviews)</p>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="text-lg font-semibold">{earningsData.averageRating}</span>
              </div>
            </div>

            <div className="space-y-4">
              {recentReviews.map((review) => (
                <div key={review.id} className="card p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-medium text-sm">
                          {review.clientName.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{review.clientName}</h4>
                        <div className="flex items-center gap-1">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              className={`w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                  <p className="text-gray-600">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )

      case 'settings':
        return (
          <div className="space-y-6">
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Profile Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Hourly Rate</label>
                  <input 
                    type="number" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your hourly rate"
                    defaultValue="120"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Expertise Areas</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>Frontend Development</option>
                    <option>Backend Development</option>
                    <option>Data Science</option>
                    <option>UX/UI Design</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                  <textarea 
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Tell clients about your expertise and experience"
                  />
                </div>
              </div>
            </div>

            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Availability</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Monday - Friday</span>
                  <div className="flex items-center gap-2">
                    <input type="time" className="px-2 py-1 border border-gray-300 rounded" defaultValue="09:00" />
                    <span>to</span>
                    <input type="time" className="px-2 py-1 border border-gray-300 rounded" defaultValue="17:00" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Saturday</span>
                  <div className="flex items-center gap-2">
                    <input type="time" className="px-2 py-1 border border-gray-300 rounded" defaultValue="10:00" />
                    <span>to</span>
                    <input type="time" className="px-2 py-1 border border-gray-300 rounded" defaultValue="15:00" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )

      default: // overview
        return (
          <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">This Month</p>
                    <p className="text-2xl font-bold text-gray-900">${earningsData.thisMonth}</p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                  </div>
                </div>
              </div>
              
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Interviews</p>
                    <p className="text-2xl font-bold text-gray-900">{earningsData.interviewsCompleted}</p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
              </div>
              
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Rating</p>
                    <p className="text-2xl font-bold text-gray-900">{earningsData.averageRating}</p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                    <Star className="w-6 h-6 text-yellow-600" />
                  </div>
                </div>
              </div>
              
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">Content</p>
                    <p className="text-2xl font-bold text-gray-900">12</p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full btn-primary flex items-center justify-center gap-2">
                    <Plus className="w-4 h-4" />
                    Create New Content
                  </button>
                  <button className="w-full btn-secondary flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4" />
                    Set Availability
                  </button>
                  <button className="w-full btn-secondary flex items-center justify-center gap-2">
                    <MessageCircle className="w-4 h-4" />
                    View Messages
                  </button>
                </div>
              </div>

              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <Award className="w-4 h-4 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">New 5-star review</p>
                      <p className="text-xs text-gray-500">2 hours ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Calendar className="w-4 h-4 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Interview booked</p>
                      <p className="text-xs text-gray-500">1 day ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <FileText className="w-4 h-4 text-purple-600" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">Content published</p>
                      <p className="text-xs text-gray-500">3 days ago</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Expert Dashboard</h1>
        <p className="text-gray-600">Manage your interviews, earnings, and content</p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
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
      <div>
        {renderTabContent()}
      </div>
    </div>
  )
}

export default ExpertDashboard 