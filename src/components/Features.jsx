import { 
  BarChart3, 
  Target, 
  BookOpen, 
  Users, 
  Zap, 
  Shield, 
  Smartphone, 
  Globe,
  Brain,
  Trophy,
  Clock,
  MessageSquare
} from 'lucide-react'

const Features = () => {
  const features = [
    {
      icon: BarChart3,
      title: "Advanced Analytics",
      description: "Track your progress with detailed analytics and insights that help you understand your learning patterns.",
      color: "primary"
    },
    {
      icon: Target,
      title: "Goal Setting",
      description: "Set personalized goals and milestones to keep yourself motivated and on track with your career objectives.",
      color: "secondary"
    },
    {
      icon: BookOpen,
      title: "Rich Content Library",
      description: "Access thousands of courses, articles, and resources curated by industry experts and thought leaders.",
      color: "primary"
    },
    {
      icon: Users,
      title: "Community Learning",
      description: "Connect with peers, share experiences, and learn from others in your field through our vibrant community.",
      color: "secondary"
    },
    {
      icon: Zap,
      title: "AI-Powered Recommendations",
      description: "Get personalized learning recommendations based on your skills, goals, and career aspirations.",
      color: "primary"
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is protected with enterprise-grade security and privacy controls you can trust.",
      color: "secondary"
    },
    {
      icon: Smartphone,
      title: "Mobile-First Design",
      description: "Learn on the go with our responsive mobile app that works seamlessly across all devices.",
      color: "primary"
    },
    {
      icon: Globe,
      title: "Global Access",
      description: "Access your learning materials from anywhere in the world with our cloud-based platform.",
      color: "secondary"
    },
    {
      icon: Brain,
      title: "Adaptive Learning",
      description: "Our AI adapts to your learning style and pace, ensuring optimal knowledge retention.",
      color: "primary"
    },
    {
      icon: Trophy,
      title: "Achievement System",
      description: "Earn badges, certificates, and recognition as you progress through your learning journey.",
      color: "secondary"
    },
    {
      icon: Clock,
      title: "Flexible Scheduling",
      description: "Learn at your own pace with flexible scheduling that fits your busy lifestyle.",
      color: "primary"
    },
    {
      icon: MessageSquare,
      title: "Expert Support",
      description: "Get help when you need it with 24/7 expert support and mentorship opportunities.",
      color: "secondary"
    }
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 gradient-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features for Your Growth
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Everything you need to accelerate your career development, all in one comprehensive platform.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card p-6 group">
                             <div className={`w-12 h-12 rounded-lg ${feature.color === 'primary' ? 'bg-teal-100' : 'bg-green-100'} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                 <feature.icon className={`w-6 h-6 ${feature.color === 'primary' ? 'text-teal-600' : 'text-green-600'}`} />
              </div>
                             <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Feature Highlight */}
        <div className="mt-20">
          <div className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-gray-900 mb-6">
                  AI-Powered Learning Experience
                </h3>
                <p className="text-lg text-gray-600 mb-8">
                  Our advanced AI technology personalizes your learning journey, adapting to your unique needs and helping you achieve your goals faster than ever before.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Personalized learning paths</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Intelligent content recommendations</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Adaptive difficulty adjustment</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    <span className="text-gray-700">Predictive success modeling</span>
                  </div>
                </div>
              </div>
                             <div className="bg-gradient-to-br from-teal-100 to-green-100 rounded-xl p-8">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Learning Efficiency</span>
                                         <span className="text-sm font-bold text-teal-600">+40%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                                         <div className="bg-gradient-to-r from-teal-500 to-green-500 h-3 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Retention Rate</span>
                                         <span className="text-sm font-bold text-teal-600">92%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                                         <div className="bg-gradient-to-r from-teal-500 to-green-500 h-3 rounded-full" style={{ width: '92%' }}></div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">Completion Rate</span>
                                         <span className="text-sm font-bold text-teal-600">78%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                                         <div className="bg-gradient-to-r from-teal-500 to-green-500 h-3 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Features 