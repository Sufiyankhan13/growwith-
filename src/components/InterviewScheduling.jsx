import { useState } from 'react'
import { Calendar, Clock, User, Video, MessageCircle, Star, CheckCircle, X, Send } from 'lucide-react'

const InterviewScheduling = () => {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [selectedInterview, setSelectedInterview] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)

  // Sample interview data
  const interviews = {
    upcoming: [
      {
        id: 1,
        candidate: {
          name: 'Sarah Johnson',
          email: 'sarah.johnson@email.com',
          role: 'Frontend Developer',
          experience: '3 years',
          skills: ['React', 'TypeScript', 'CSS', 'JavaScript']
        },
        job: {
          title: 'Senior Frontend Developer',
          company: 'TechCorp Inc.',
          salary: '$120k - $180k'
        },
        scheduledDate: '2024-01-20',
        scheduledTime: '14:00',
        duration: 60,
        type: 'technical',
        status: 'confirmed',
        notes: 'Focus on React performance optimization and state management'
      },
      {
        id: 2,
        candidate: {
          name: 'Michael Chen',
          email: 'michael.chen@email.com',
          role: 'Data Scientist',
          experience: '5 years',
          skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow']
        },
        job: {
          title: 'Senior Data Scientist',
          company: 'DataFlow Analytics',
          salary: '$130k - $170k'
        },
        scheduledDate: '2024-01-22',
        scheduledTime: '10:00',
        duration: 90,
        type: 'behavioral',
        status: 'confirmed',
        notes: 'Discuss previous ML projects and team leadership experience'
      }
    ],
    completed: [
      {
        id: 3,
        candidate: {
          name: 'Emily Rodriguez',
          email: 'emily.rodriguez@email.com',
          role: 'UX Designer',
          experience: '4 years',
          skills: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping']
        },
        job: {
          title: 'Senior UX Designer',
          company: 'Design Studio Pro',
          salary: '$100k - $140k'
        },
        scheduledDate: '2024-01-18',
        scheduledTime: '15:00',
        duration: 75,
        type: 'portfolio',
        status: 'completed',
        rating: 4.2,
        feedback: 'Strong portfolio and communication skills. Areas for improvement: technical implementation knowledge.',
        recommendation: 'recommend'
      },
      {
        id: 4,
        candidate: {
          name: 'David Kim',
          email: 'david.kim@email.com',
          role: 'DevOps Engineer',
          experience: '6 years',
          skills: ['Docker', 'Kubernetes', 'AWS', 'Terraform']
        },
        job: {
          title: 'Senior DevOps Engineer',
          company: 'CloudTech Solutions',
          salary: '$140k - $190k'
        },
        scheduledDate: '2024-01-16',
        scheduledTime: '11:00',
        duration: 60,
        type: 'technical',
        status: 'completed',
        rating: 3.8,
        feedback: 'Good technical knowledge but struggled with system design questions. Needs more experience with large-scale deployments.',
        recommendation: 'not_recommend'
      }
    ]
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getRecommendationColor = (recommendation) => {
    switch (recommendation) {
      case 'recommend': return 'bg-green-100 text-green-800'
      case 'not_recommend': return 'bg-red-100 text-red-800'
      case 'maybe': return 'bg-yellow-100 text-yellow-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  const formatTime = (time) => {
    return new Date(`2000-01-01T${time}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    })
  }

  return (
    <section id="interview-scheduling" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Interview Management
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Schedule, conduct, and provide feedback for candidate interviews. Help companies find the best talent.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">
              {interviews.upcoming.length}
            </div>
            <div className="text-gray-600">Upcoming Interviews</div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">
              {interviews.completed.length}
            </div>
            <div className="text-gray-600">Completed This Week</div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">
              4.2
            </div>
            <div className="text-gray-600">Average Rating</div>
          </div>
          <div className="card p-6 text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">
              $2,450
            </div>
            <div className="text-gray-600">Earnings This Month</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <div className="flex border-b border-gray-200">
            {[
              { key: 'upcoming', label: 'Upcoming', count: interviews.upcoming.length },
              { key: 'completed', label: 'Completed', count: interviews.completed.length }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-6 py-3 font-medium border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            ))}
          </div>
        </div>

        {/* Interview List */}
        <div className="space-y-6">
          {interviews[activeTab].map((interview) => (
            <div key={interview.id} className="card p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">
                      {interview.candidate.name}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(interview.status)}`}>
                      {interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}
                    </span>
                    {interview.rating && (
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600">{interview.rating}</span>
                      </div>
                    )}
                  </div>
                  <p className="text-gray-600 mb-2">{interview.candidate.role} • {interview.candidate.experience} experience</p>
                  <p className="text-sm text-gray-500">{interview.job.title} at {interview.job.company}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-semibold text-gray-900">
                    {formatDate(interview.scheduledDate)}
                  </div>
                  <div className="text-gray-600">
                    {formatTime(interview.scheduledTime)} • {interview.duration} min
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {interview.candidate.skills.slice(0, 4).map((skill, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {interview.notes && (
                <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-1">Interview Notes</h4>
                  <p className="text-sm text-gray-600">{interview.notes}</p>
                </div>
              )}

              {interview.status === 'completed' && interview.feedback && (
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-1">Your Feedback</h4>
                  <p className="text-sm text-gray-600 mb-2">{interview.feedback}</p>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getRecommendationColor(interview.recommendation)}`}>
                    {interview.recommendation === 'recommend' ? 'Recommended' : 
                     interview.recommendation === 'not_recommend' ? 'Not Recommended' : 'Maybe'}
                  </span>
                </div>
              )}

              <div className="flex gap-3">
                {interview.status === 'confirmed' && (
                  <>
                    <button className="btn-primary flex items-center gap-2">
                      <Video className="w-4 h-4" />
                      Start Interview
                    </button>
                    <button className="btn-secondary flex items-center gap-2">
                      <MessageCircle className="w-4 h-4" />
                      Send Message
                    </button>
                    <button className="btn-secondary">
                      Reschedule
                    </button>
                  </>
                )}
                {interview.status === 'completed' && (
                  <button
                    onClick={() => {
                      setSelectedInterview(interview)
                      setShowFeedback(true)
                    }}
                    className="btn-secondary"
                  >
                    View Details
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Feedback Modal */}
        {showFeedback && selectedInterview && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Interview Feedback</h2>
                    <p className="text-gray-600">{selectedInterview.candidate.name} - {selectedInterview.job.title}</p>
                  </div>
                  <button
                    onClick={() => setShowFeedback(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Interview Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Date:</span>
                        <p className="font-medium">{formatDate(selectedInterview.scheduledDate)}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Duration:</span>
                        <p className="font-medium">{selectedInterview.duration} minutes</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Type:</span>
                        <p className="font-medium">{selectedInterview.type.charAt(0).toUpperCase() + selectedInterview.type.slice(1)}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Rating:</span>
                        <p className="font-medium">{selectedInterview.rating}/5</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Candidate Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedInterview.candidate.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Detailed Feedback</h3>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-700">{selectedInterview.feedback}</p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Recommendation</h3>
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getRecommendationColor(selectedInterview.recommendation)}`}>
                      {selectedInterview.recommendation === 'recommend' ? '✅ Recommended for the position' : 
                       selectedInterview.recommendation === 'not_recommend' ? '❌ Not recommended' : '🤔 Maybe - needs more consideration'}
                    </span>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={() => setShowFeedback(false)}
                      className="btn-secondary flex-1"
                    >
                      Close
                    </button>
                    <button className="btn-primary flex-1">
                      Send to Company
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default InterviewScheduling 