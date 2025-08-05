import { useState } from 'react'
import { Check, Star, Zap, Crown, Users } from 'lucide-react'

const Pricing = () => {
  const [isAnnual, setIsAnnual] = useState(false)

  const plans = [
    {
      name: "Basic",
      icon: Users,
      price: { monthly: 39, annual: 29 },
      description: "Perfect for job seekers starting their interview preparation",
      features: [
        "AI Resume Analyzer",
        "Basic interview practice",
        "1 expert consultation/month",
        "Progress tracking dashboard",
        "Email support",
        "Mobile-responsive platform"
      ],
      popular: false,
      color: "gray"
    },
    {
      name: "Professional",
      icon: Zap,
      price: { monthly: 89, annual: 69 },
      description: "Ideal for serious job seekers and career changers",
      features: [
        "Everything in Basic",
        "Unlimited AI tools access",
        "AI Interview Assistant",
        "AI Skill Gap Analyzer",
        "5 expert consultations/month",
        "Advanced analytics dashboard",
        "Priority booking",
        "Priority support"
      ],
      popular: true,
      color: "primary"
    },
    {
      name: "Expert",
      icon: Crown,
      price: { monthly: 149, annual: 119 },
      description: "For professionals offering interview expertise",
      features: [
        "Expert profile creation",
        "Unlimited interview sessions",
        "Earnings tracking dashboard",
        "Expert performance analytics",
        "Client management tools",
        "Priority platform listing",
        "Dedicated success manager",
        "Custom rate setting"
      ],
      popular: false,
      color: "secondary"
    }
  ]

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Choose Your Interview Success Plan
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Flexible pricing options designed to fit your interview preparation needs and career goals.
          </p>

          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4">
            <span className={`text-sm font-medium ${!isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                isAnnual ? 'bg-primary-500' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isAnnual ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm font-medium ${isAnnual ? 'text-gray-900' : 'text-gray-500'}`}>
              Annual
                               <span className="ml-1 text-teal-600 font-bold">Save 20%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative card p-8 ${
                                 plan.popular ? 'ring-2 ring-teal-500 scale-105' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-teal-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                               <div className={`w-12 h-12 rounded-lg ${plan.color === 'primary' ? 'bg-teal-100' : plan.color === 'secondary' ? 'bg-green-100' : 'bg-gray-100'} flex items-center justify-center mx-auto mb-4`}>
                 <plan.icon className={`w-6 h-6 ${plan.color === 'primary' ? 'text-teal-600' : plan.color === 'secondary' ? 'text-green-600' : 'text-gray-600'}`} />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              <div className="text-center mb-8">
                <div className="flex items-baseline justify-center">
                  <span className="text-4xl font-bold text-gray-900">
                    ${isAnnual ? plan.price.annual : plan.price.monthly}
                  </span>
                  <span className="text-gray-500 ml-1">/month</span>
                </div>
                {isAnnual && (
                  <p className="text-sm text-primary-600 mt-2">
                    Billed annually (${plan.price.annual * 12})
                  </p>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start">
                    <Check className="w-5 h-5 text-teal-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                  plan.popular
                    ? 'btn-primary'
                    : 'bg-white text-primary-600 border-2 border-primary-600 hover:bg-primary-50'
                }`}
              >
                {plan.popular ? 'Get Started' : 'Choose Plan'}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="card p-6">
              <h4 className="font-semibold text-gray-900 mb-2">How do expert consultations work?</h4>
              <p className="text-gray-600">Book 1-on-1 sessions with industry experts for mock interviews, career advice, and personalized feedback.</p>
            </div>
            
            <div className="card p-6">
              <h4 className="font-semibold text-gray-900 mb-2">What AI tools are included?</h4>
              <p className="text-gray-600">Resume Analyzer, Interview Assistant, and Skill Gap Analyzer - all powered by advanced AI algorithms.</p>
            </div>
            
            <div className="card p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Can I become an expert on the platform?</h4>
              <p className="text-gray-600">Yes! Apply for our Expert plan to offer your expertise and earn money helping job seekers.</p>
            </div>
            
            <div className="card p-6">
              <h4 className="font-semibold text-gray-900 mb-2">Is there a free trial?</h4>
              <p className="text-gray-600">Yes, we offer a 7-day free trial to test our AI tools and book your first expert consultation.</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
                     <div className="bg-gradient-to-r from-teal-50 to-green-50 rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Ace Your Next Interview?
            </h3>
            <p className="text-gray-600 mb-6">
              Start your 7-day free trial and get access to AI tools and expert consultations.
            </p>
            <button className="btn-primary">
              Start Free Trial
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Pricing 