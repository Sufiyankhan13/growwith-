import { Search, Calendar, MessageCircle, TrendingUp } from 'lucide-react'

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Find Your Expert",
      description: "Browse our network of industry professionals and find the perfect expert for your interview preparation needs.",
      color: "primary"
    },
    {
      icon: Calendar,
      title: "Book Your Session",
      description: "Schedule a convenient time for your mock interview or consultation session with your chosen expert.",
      color: "secondary"
    },
    {
      icon: MessageCircle,
      title: "Practice & Learn",
      description: "Engage in realistic interview scenarios and receive real-time feedback on your performance.",
      color: "primary"
    },
    {
      icon: TrendingUp,
      title: "Land Your Dream Job",
      description: "Apply your improved skills and confidence to ace real interviews and secure your ideal position.",
      color: "secondary"
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Four simple steps to transform your interview skills and land your dream job. 
            Connect with industry experts and get the guidance you need to succeed.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Step Number */}
                             <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-r from-teal-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                {index + 1}
              </div>

              {/* Step Card */}
              <div className="card p-6 h-full">
                               <div className={`w-12 h-12 rounded-lg ${step.color === 'primary' ? 'bg-teal-100' : 'bg-green-100'} flex items-center justify-center mb-4`}>
                 <step.icon className={`w-6 h-6 ${step.color === 'primary' ? 'text-teal-600' : 'text-green-600'}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600">
                  {step.description}
                </p>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-teal-500 to-green-500 transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Ace Your Next Interview?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of professionals who have successfully landed their dream jobs with expert guidance.
            </p>
            <button className="btn-primary">
              Find an Expert Now
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks 