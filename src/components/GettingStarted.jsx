import { useState } from 'react'
import { 
  X, 
  CheckCircle, 
  ArrowRight, 
  Star, 
  Users, 
  Brain, 
  Target, 
  Zap,
  Play,
  BookOpen,
  Calendar,
  TrendingUp,
  Award,
  Rocket
} from 'lucide-react'

const GettingStarted = ({ onClose, userType }) => {
  const [currentStep, setCurrentStep] = useState(0)

  const steps = [
    {
      title: "Welcome to GrowWith! 🚀",
      description: "Your journey to career success starts here. Let's get you set up in just a few steps.",
      icon: Rocket,
      color: "from-blue-500 to-purple-600",
      features: [
        "AI-powered interview preparation",
        "Connect with industry experts",
        "Personalized learning paths",
        "Real-time feedback and analytics"
      ]
    },
    {
      title: "Complete Your Profile",
      description: "Help us personalize your experience by sharing your background and goals.",
      icon: Users,
      color: "from-green-500 to-emerald-600",
      features: [
        "Add your skills and experience",
        "Set career goals and preferences",
        "Upload your resume",
        "Choose your expertise areas"
      ]
    },
    {
      title: "Explore Smart Hub",
      description: "Discover our AI-powered tools and resources to accelerate your growth.",
      icon: Brain,
      color: "from-purple-500 to-pink-600",
      features: [
        "AI Resume Analyzer",
        "Interview Practice Sessions",
        "Skill Gap Analysis",
        "Learning Path Recommendations"
      ]
    },
    {
      title: "Book Your First Session",
      description: "Ready to take action? Book your first interview or consultation.",
      icon: Calendar,
      color: "from-orange-500 to-red-600",
      features: [
        "Browse expert profiles",
        "Schedule mock interviews",
        "Get personalized feedback",
        "Track your progress"
      ]
    }
  ]

  const expertSteps = [
    {
      title: "Welcome, Expert! 🎯",
      description: "Join our community of industry professionals and start helping others grow.",
      icon: Award,
      color: "from-purple-500 to-blue-600",
      features: [
        "Set your availability and rates",
        "Define your expertise areas",
        "Create your expert profile",
        "Start receiving interview requests"
      ]
    },
    {
      title: "Set Up Your Profile",
      description: "Showcase your expertise and experience to attract the right clients.",
      icon: Users,
      color: "from-green-500 to-emerald-600",
      features: [
        "Add your professional background",
        "Upload certifications and achievements",
        "Set your interview rates",
        "Define your availability schedule"
      ]
    },
    {
      title: "Access Expert Tools",
      description: "Get access to our suite of tools designed for interview experts.",
      icon: Brain,
      color: "from-blue-500 to-purple-600",
      features: [
        "Interview scheduling dashboard",
        "Client management tools",
        "Earnings tracking",
        "Performance analytics"
      ]
    },
    {
      title: "Start Your Journey",
      description: "You're all set! Start receiving and managing interview requests.",
      icon: TrendingUp,
      color: "from-orange-500 to-red-600",
      features: [
        "Review incoming requests",
        "Schedule interview sessions",
        "Provide feedback and ratings",
        "Track your earnings"
      ]
    }
  ]

  const currentSteps = userType === 'expert' ? expertSteps : steps
  const currentStepData = currentSteps[currentStep]
  const Icon = currentStepData.icon

  const handleNext = () => {
    if (currentStep < currentSteps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      onClose()
    }
  }

  const handleSkip = () => {
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden animate-fade-in-up">
        {/* Header */}
        <div className="relative p-8 bg-gradient-to-r from-blue-50 to-purple-50">
          <button
            onClick={handleSkip}
            className="absolute top-6 right-6 p-2 rounded-xl bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className={`w-16 h-16 bg-gradient-to-r ${currentStepData.color} rounded-2xl flex items-center justify-center shadow-xl`}>
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gradient mb-2">{currentStepData.title}</h1>
              <p className="text-gray-600 text-lg">{currentStepData.description}</p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="progress-fill h-full rounded-full transition-all duration-500"
              style={{ width: `${((currentStep + 1) / currentSteps.length) * 100}%` }}
            ></div>
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-sm text-gray-600">Step {currentStep + 1} of {currentSteps.length}</span>
            <span className="text-sm font-medium text-gray-900">{Math.round(((currentStep + 1) / currentSteps.length) * 100)}% Complete</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Features List */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2 text-yellow-500" />
                What you'll get:
              </h3>
              {currentStepData.features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 rounded-xl bg-gradient-to-r from-gray-50 to-gray-100/50">
                  <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">{feature}</span>
                </div>
              ))}
            </div>

            {/* Interactive Preview */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-6 border border-gray-200/30">
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Play className="w-5 h-5 mr-2 text-blue-600" />
                Quick Preview
              </h3>
              
              {currentStep === 0 && (
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-xl shadow-md">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">AI Interview Assistant</h4>
                        <p className="text-sm text-gray-600">Practice with AI</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="h-2 bg-gray-200 rounded-full">
                        <div className="h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full w-3/4"></div>
                      </div>
                      <p className="text-xs text-gray-500">75% confidence score</p>
                    </div>
                  </div>
                  
                  <div className="p-4 bg-white rounded-xl shadow-md">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">Expert Network</h4>
                        <p className="text-sm text-gray-600">150+ industry experts</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 1 && (
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-xl shadow-md">
                    <h4 className="font-semibold text-gray-900 mb-3">Profile Completion</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Basic Info</span>
                        <CheckCircle className="w-4 h-4 text-green-500" />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Skills</span>
                        <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Experience</span>
                        <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">Goals</span>
                        <div className="w-4 h-4 border-2 border-gray-300 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-xl shadow-md">
                    <h4 className="font-semibold text-gray-900 mb-3">Smart Hub Tools</h4>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="p-3 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                        <BookOpen className="w-6 h-6 text-blue-600 mb-2" />
                        <p className="text-sm font-medium text-gray-900">Resume Analyzer</p>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                        <Brain className="w-6 h-6 text-purple-600 mb-2" />
                        <p className="text-sm font-medium text-gray-900">Skill Assessment</p>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                        <Target className="w-6 h-6 text-green-600 mb-2" />
                        <p className="text-sm font-medium text-gray-900">Learning Path</p>
                      </div>
                      <div className="p-3 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg">
                        <Zap className="w-6 h-6 text-orange-600 mb-2" />
                        <p className="text-sm font-medium text-gray-900">Practice Tests</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-xl shadow-md">
                    <h4 className="font-semibold text-gray-900 mb-3">Available Experts</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3 p-2 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full"></div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Sarah Johnson</p>
                          <p className="text-sm text-gray-600">Frontend Developer</p>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium ml-1">4.9</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-2 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-green-600 rounded-full"></div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Mike Chen</p>
                          <p className="text-sm text-gray-600">Backend Engineer</p>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm font-medium ml-1">4.8</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-8 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between">
            <button
              onClick={handleSkip}
              className="text-gray-600 hover:text-gray-800 font-medium transition-colors duration-300"
            >
              Skip for now
            </button>
            
            <button
              onClick={handleNext}
              className="btn-primary flex items-center space-x-2"
            >
              <span>{currentStep === currentSteps.length - 1 ? 'Get Started' : 'Continue'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GettingStarted 