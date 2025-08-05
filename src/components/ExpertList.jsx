import { useState } from 'react'
import { Search, Star, Clock, DollarSign, Calendar, MessageCircle, Filter, MapPin, Award, User } from 'lucide-react'

const ExpertList = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedExpertise, setSelectedExpertise] = useState('')
  const [selectedExpert, setSelectedExpert] = useState(null)
  const [showBooking, setShowBooking] = useState(false)

  // Sample experts data
  const experts = [
    {
      id: 1,
      name: 'Sarah Johnson',
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc.',
      expertise: 'Frontend Development',
      experience: '8 years',
      rating: 4.8,
      reviews: 127,
      hourlyRate: 120,
      location: 'San Francisco, CA',
      availability: 'Available this week',
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      bio: 'Senior Frontend Developer with 8+ years of experience building scalable web applications. Expert in React ecosystem and modern JavaScript frameworks.',
      interviewTypes: ['Technical', 'System Design', 'Behavioral'],
      languages: ['English', 'Spanish'],
      completedInterviews: 156,
      successRate: '94%'
    },
    {
      id: 2,
      name: 'Michael Chen',
      title: 'Senior Data Scientist',
      company: 'DataFlow Analytics',
      expertise: 'Data Science',
      experience: '6 years',
      rating: 4.9,
      reviews: 89,
      hourlyRate: 150,
      location: 'New York, NY',
      availability: 'Available next week',
      skills: ['Python', 'Machine Learning', 'SQL', 'TensorFlow'],
      bio: 'Experienced Data Scientist specializing in machine learning and statistical analysis. Helped companies implement data-driven solutions.',
      interviewTypes: ['Technical', 'Case Study', 'Behavioral'],
      languages: ['English', 'Mandarin'],
      completedInterviews: 98,
      successRate: '96%'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      title: 'UX/UI Design Lead',
      company: 'Design Studio Pro',
      expertise: 'UX/UI Design',
      experience: '7 years',
      rating: 4.7,
      reviews: 203,
      hourlyRate: 110,
      location: 'Remote',
      availability: 'Available today',
      skills: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping'],
      bio: 'UX/UI Design Lead with expertise in user-centered design and product strategy. Passionate about creating intuitive user experiences.',
      interviewTypes: ['Portfolio Review', 'Design Challenge', 'Behavioral'],
      languages: ['English', 'Portuguese'],
      completedInterviews: 234,
      successRate: '92%'
    },
    {
      id: 4,
      name: 'David Kim',
      title: 'DevOps Engineer',
      company: 'CloudTech Solutions',
      expertise: 'DevOps',
      experience: '9 years',
      rating: 4.6,
      reviews: 76,
      hourlyRate: 130,
      location: 'Austin, TX',
      availability: 'Available this weekend',
      skills: ['Docker', 'Kubernetes', 'AWS', 'Terraform'],
      bio: 'Senior DevOps Engineer with extensive experience in cloud infrastructure and CI/CD pipelines. Expert in automation and scalability.',
      interviewTypes: ['Technical', 'System Design', 'Infrastructure'],
      languages: ['English', 'Korean'],
      completedInterviews: 112,
      successRate: '91%'
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      title: 'Product Manager',
      company: 'Innovate Labs',
      expertise: 'Product Management',
      experience: '10 years',
      rating: 4.9,
      reviews: 145,
      hourlyRate: 140,
      location: 'Seattle, WA',
      availability: 'Available next week',
      skills: ['Product Strategy', 'Agile', 'Analytics', 'User Research'],
      bio: 'Senior Product Manager with experience leading product teams and launching successful products. Expert in product strategy and user research.',
      interviewTypes: ['Case Study', 'Product Strategy', 'Behavioral'],
      languages: ['English'],
      completedInterviews: 189,
      successRate: '95%'
    }
  ]

  const expertiseAreas = [
    'All Areas',
    'Frontend Development',
    'Backend Development',
    'Data Science',
    'UX/UI Design',
    'DevOps',
    'Product Management',
    'Mobile Development',
    'Machine Learning'
  ]

  const filteredExperts = experts.filter(expert => {
    const matchesSearch = expert.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.expertise.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         expert.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesExpertise = !selectedExpertise || selectedExpertise === 'All Areas' || expert.expertise === selectedExpertise
    return matchesSearch && matchesExpertise
  })

  const handleBookInterview = (expert) => {
    setSelectedExpert(expert)
    setShowBooking(true)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Interview Experts</h1>
        <p className="text-gray-600">Book interviews with industry experts to prepare for your next job opportunity</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8">
        <div className="card p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search experts by name, expertise, or skills..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="md:w-64">
              <select
                value={selectedExpertise}
                onChange={(e) => setSelectedExpertise(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {expertiseAreas.map(area => (
                  <option key={area} value={area}>{area}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredExperts.length} of {experts.length} experts
        </p>
      </div>

      {/* Experts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredExperts.map((expert) => (
          <div key={expert.id} className="card p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{expert.name}</h3>
                  <p className="text-gray-600">{expert.title}</p>
                  <p className="text-sm text-gray-500">{expert.company}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 mb-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="font-semibold">{expert.rating}</span>
                  <span className="text-gray-500">({expert.reviews})</span>
                </div>
                <div className="flex items-center gap-1 text-green-600 font-semibold">
                  <DollarSign className="w-4 h-4" />
                  {expert.hourlyRate}/hr
                </div>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Award className="w-4 h-4 text-blue-600" />
                <span className="font-medium text-gray-900">{expert.expertise}</span>
                <span className="text-gray-500">• {expert.experience} experience</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                {expert.location}
                <span className="mx-2">•</span>
                <Clock className="w-4 h-4" />
                {expert.availability}
              </div>
            </div>

            <p className="text-gray-600 mb-4 line-clamp-2">{expert.bio}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {expert.skills.slice(0, 4).map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
              {expert.skills.length > 4 && (
                <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                  +{expert.skills.length - 4} more
                </span>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                <span className="font-medium">{expert.completedInterviews}</span> interviews completed
                <span className="mx-2">•</span>
                <span className="text-green-600 font-medium">{expert.successRate}</span> success rate
              </div>
              <button
                onClick={() => handleBookInterview(expert)}
                className="btn-primary flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                Book Interview
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Booking Modal */}
      {showBooking && selectedExpert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">Book Interview</h2>
                  <p className="text-gray-600">Schedule an interview with {selectedExpert.name}</p>
                </div>
                <button
                  onClick={() => setShowBooking(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-6">
                {/* Expert Info */}
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <User className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedExpert.name}</h3>
                      <p className="text-gray-600">{selectedExpert.title} at {selectedExpert.company}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-yellow-400 fill-current" />
                          <span className="text-sm">{selectedExpert.rating}</span>
                        </div>
                        <div className="flex items-center gap-1 text-green-600">
                          <DollarSign className="w-4 h-4" />
                          <span className="text-sm font-medium">{selectedExpert.hourlyRate}/hr</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interview Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Interview Type</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    {selectedExpert.interviewTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Date</label>
                    <input
                      type="date"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Time</label>
                    <input
                      type="time"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Duration</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="90">1.5 hours</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Any specific topics or areas you'd like to focus on..."
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4 pt-4">
                  <button
                    onClick={() => setShowBooking(false)}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                  <button className="btn-primary flex-1">
                    Book Interview
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default ExpertList 