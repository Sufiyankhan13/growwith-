import { useState } from 'react'
import { 
  Target, 
  CheckCircle, 
  Clock, 
  Star, 
  Users, 
  TrendingUp, 
  BookOpen, 
  Play,
  ArrowRight,
  Award,
  Calendar,
  Bookmark
} from 'lucide-react'

const LearningPath = () => {
  const [selectedPath, setSelectedPath] = useState(null)

  const learningPaths = [
    {
      id: 'frontend-developer',
      title: 'Frontend Developer',
      description: 'Master modern frontend development with React, TypeScript, and advanced JavaScript concepts',
      duration: '8-12 weeks',
      difficulty: 'Intermediate',
      rating: 4.8,
      students: 1247,
      completionRate: '78%',
      isPopular: true,
      modules: [
        {
          id: 1,
          title: 'JavaScript Fundamentals',
          description: 'Core JavaScript concepts, ES6+ features, and modern syntax',
          duration: '2 weeks',
          lessons: 12,
          completed: true,
          resources: ['Video Course', 'Practice Exercises', 'Code Challenges']
        },
        {
          id: 2,
          title: 'React & TypeScript',
          description: 'Build scalable applications with React and TypeScript',
          duration: '3 weeks',
          lessons: 18,
          completed: true,
          resources: ['Interactive Tutorial', 'Project Building', 'Code Reviews']
        },
        {
          id: 3,
          title: 'Advanced Frontend Concepts',
          description: 'State management, performance optimization, and testing',
          duration: '2 weeks',
          lessons: 10,
          completed: false,
          resources: ['Advanced Tutorials', 'Performance Labs', 'Testing Framework']
        },
        {
          id: 4,
          title: 'Interview Preparation',
          description: 'Technical interview practice and system design concepts',
          duration: '1 week',
          lessons: 8,
          completed: false,
          resources: ['Mock Interviews', 'Question Bank', 'System Design Guide']
        }
      ],
      skills: ['JavaScript', 'React', 'TypeScript', 'CSS', 'Testing', 'Performance'],
      careerOutcomes: ['Frontend Developer', 'React Developer', 'UI Engineer'],
      expert: {
        name: 'Sarah Johnson',
        title: 'Senior Frontend Developer',
        company: 'TechCorp Inc.',
        rating: 4.9
      }
    },
    {
      id: 'data-scientist',
      title: 'Data Scientist',
      description: 'Learn data analysis, machine learning, and statistical modeling for data-driven insights',
      duration: '12-16 weeks',
      difficulty: 'Advanced',
      rating: 4.7,
      students: 892,
      completionRate: '65%',
      isPopular: false,
      modules: [
        {
          id: 1,
          title: 'Python for Data Science',
          description: 'Python programming, pandas, numpy, and data manipulation',
          duration: '3 weeks',
          lessons: 15,
          completed: true,
          resources: ['Python Course', 'Data Manipulation', 'Pandas Tutorial']
        },
        {
          id: 2,
          title: 'Machine Learning Fundamentals',
          description: 'Supervised and unsupervised learning algorithms',
          duration: '4 weeks',
          lessons: 20,
          completed: false,
          resources: ['ML Course', 'Algorithm Practice', 'Real Projects']
        },
        {
          id: 3,
          title: 'Statistical Analysis',
          description: 'Statistical methods, hypothesis testing, and data visualization',
          duration: '3 weeks',
          lessons: 14,
          completed: false,
          resources: ['Statistics Course', 'Visualization Tools', 'Case Studies']
        },
        {
          id: 4,
          title: 'Advanced ML & Deep Learning',
          description: 'Neural networks, deep learning frameworks, and model deployment',
          duration: '2 weeks',
          lessons: 12,
          completed: false,
          resources: ['Deep Learning', 'Model Deployment', 'Production ML']
        }
      ],
      skills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Deep Learning', 'Data Visualization'],
      careerOutcomes: ['Data Scientist', 'ML Engineer', 'Data Analyst'],
      expert: {
        name: 'Michael Chen',
        title: 'Senior Data Scientist',
        company: 'DataFlow Analytics',
        rating: 4.8
      }
    },
    {
      id: 'ux-designer',
      title: 'UX/UI Designer',
      description: 'Master user experience design, prototyping, and design thinking methodologies',
      duration: '10-14 weeks',
      difficulty: 'Intermediate',
      rating: 4.9,
      students: 567,
      completionRate: '82%',
      isPopular: true,
      modules: [
        {
          id: 1,
          title: 'Design Fundamentals',
          description: 'Principles of design, color theory, and typography',
          duration: '2 weeks',
          lessons: 10,
          completed: true,
          resources: ['Design Theory', 'Color Workshop', 'Typography Guide']
        },
        {
          id: 2,
          title: 'User Research & Testing',
          description: 'User research methods, usability testing, and user personas',
          duration: '3 weeks',
          lessons: 16,
          completed: false,
          resources: ['Research Methods', 'Testing Tools', 'Persona Creation']
        },
        {
          id: 3,
          title: 'Prototyping & Wireframing',
          description: 'Figma, Sketch, and advanced prototyping techniques',
          duration: '3 weeks',
          lessons: 14,
          completed: false,
          resources: ['Figma Mastery', 'Prototyping', 'Design Systems']
        },
        {
          id: 4,
          title: 'Portfolio & Interview Prep',
          description: 'Build a compelling portfolio and prepare for design interviews',
          duration: '2 weeks',
          lessons: 8,
          completed: false,
          resources: ['Portfolio Building', 'Case Studies', 'Interview Prep']
        }
      ],
      skills: ['User Research', 'Prototyping', 'Figma', 'Design Systems', 'Usability Testing', 'Visual Design'],
      careerOutcomes: ['UX Designer', 'UI Designer', 'Product Designer'],
      expert: {
        name: 'Emily Rodriguez',
        title: 'UX Design Lead',
        company: 'Design Studio Pro',
        rating: 4.9
      }
    }
  ]

  const getProgressPercentage = (modules) => {
    const completed = modules.filter(m => m.completed).length
    return Math.round((completed / modules.length) * 100)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Learning Paths</h1>
        <p className="text-gray-600">Structured learning journeys designed by industry experts to accelerate your career growth</p>
      </div>

      {/* Learning Paths Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {learningPaths.map((path) => (
          <div key={path.id} className="card p-6 hover:shadow-lg transition-shadow cursor-pointer">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {path.isPopular && (
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs font-medium rounded">Popular</span>
                  )}
                  <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">{path.difficulty}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{path.title}</h3>
                <p className="text-gray-600 mb-4">{path.description}</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{path.duration}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span>{path.rating}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{path.students}</span>
              </div>
            </div>

            {/* Progress */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600">Progress</span>
                <span className="text-blue-600 font-medium">{getProgressPercentage(path.modules)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${getProgressPercentage(path.modules)}%` }}
                ></div>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-4">
              <p className="text-sm font-medium text-gray-700 mb-2">Skills you'll learn:</p>
              <div className="flex flex-wrap gap-2">
                {path.skills.slice(0, 4).map((skill, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                    {skill}
                  </span>
                ))}
                {path.skills.length > 4 && (
                  <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    +{path.skills.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Expert */}
            <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-lg">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-blue-600 font-medium text-sm">
                  {path.expert.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{path.expert.name}</p>
                <p className="text-xs text-gray-500">{path.expert.title}</p>
              </div>
              <div className="flex items-center gap-1 ml-auto">
                <Star className="w-3 h-3 text-yellow-400 fill-current" />
                <span className="text-xs text-gray-600">{path.expert.rating}</span>
              </div>
            </div>

            {/* Action Button */}
            <button 
              onClick={() => setSelectedPath(path)}
              className="w-full btn-primary flex items-center justify-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              Start Learning Path
            </button>
          </div>
        ))}
      </div>

      {/* Learning Path Detail Modal */}
      {selectedPath && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedPath.title}</h2>
                  <p className="text-gray-600">{selectedPath.description}</p>
                </div>
                <button
                  onClick={() => setSelectedPath(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Path Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-blue-50 rounded-lg text-center">
                  <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Duration</p>
                  <p className="font-semibold text-gray-900">{selectedPath.duration}</p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg text-center">
                  <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Students</p>
                  <p className="font-semibold text-gray-900">{selectedPath.students}</p>
                </div>
                <div className="p-4 bg-yellow-50 rounded-lg text-center">
                  <Star className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Rating</p>
                  <p className="font-semibold text-gray-900">{selectedPath.rating}/5.0</p>
                </div>
                <div className="p-4 bg-purple-50 rounded-lg text-center">
                  <TrendingUp className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">Completion</p>
                  <p className="font-semibold text-gray-900">{selectedPath.completionRate}</p>
                </div>
              </div>

              {/* Modules */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Learning Modules</h3>
                <div className="space-y-4">
                  {selectedPath.modules.map((module) => (
                    <div key={module.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            module.completed ? 'bg-green-100' : 'bg-gray-100'
                          }`}>
                            {module.completed ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <span className="text-gray-600 font-medium">{module.id}</span>
                            )}
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900">{module.title}</h4>
                            <p className="text-sm text-gray-600">{module.description}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">{module.duration}</p>
                          <p className="text-xs text-gray-500">{module.lessons} lessons</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-2">
                          {module.resources.map((resource, index) => (
                            <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                              {resource}
                            </span>
                          ))}
                        </div>
                        <button className="btn-secondary text-sm flex items-center gap-2">
                          <Play className="w-4 h-4" />
                          {module.completed ? 'Review' : 'Start'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Career Outcomes */}
              <div className="mb-8">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Career Outcomes</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {selectedPath.careerOutcomes.map((outcome, index) => (
                    <div key={index} className="p-4 bg-gray-50 rounded-lg text-center">
                      <Award className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                      <p className="font-medium text-gray-900">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-4 border-t border-gray-200">
                <button className="btn-secondary flex-1 flex items-center justify-center gap-2">
                  <Bookmark className="w-4 h-4" />
                  Save Path
                </button>
                <button className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <Play className="w-4 h-4" />
                  Enroll Now
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default LearningPath 