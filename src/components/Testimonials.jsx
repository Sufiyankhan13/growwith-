import { useState } from 'react'
import { Star, Quote, TrendingUp, Award, Users, Clock } from 'lucide-react'

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Senior Software Engineer",
      company: "TechCorp",
      avatar: "SJ",
      rating: 5,
      text: "GrowWith transformed my career. The personalized learning paths and real-time progress tracking helped me master React and land my dream job. I've never felt more confident in my skills.",
      achievement: "Promoted to Senior Engineer",
      timeToAchievement: "6 months",
      skillsGained: ["React", "TypeScript", "Node.js"]
    },
    {
      name: "Michael Chen",
      role: "Product Manager",
      company: "InnovateLab",
      avatar: "MC",
      rating: 5,
      text: "The AI-powered recommendations are incredible. It knew exactly what I needed to learn to advance in product management. The community aspect made learning collaborative and fun.",
      achievement: "Increased team productivity by 40%",
      timeToAchievement: "8 months",
      skillsGained: ["Product Strategy", "Data Analysis", "Leadership"]
    },
    {
      name: "Emily Rodriguez",
      role: "UX Designer",
      company: "DesignStudio",
      avatar: "ER",
      rating: 5,
      text: "As a designer, I needed to understand development better. GrowWith's cross-functional courses helped me bridge the gap and communicate effectively with developers.",
      achievement: "Led successful product redesign",
      timeToAchievement: "4 months",
      skillsGained: ["Frontend Development", "User Research", "Prototyping"]
    },
    {
      name: "David Kim",
      role: "Data Scientist",
      company: "DataFlow",
      avatar: "DK",
      rating: 5,
      text: "The platform's analytics helped me understand my learning patterns and optimize my study time. I was able to complete my machine learning certification in record time.",
      achievement: "Published research paper",
      timeToAchievement: "10 months",
      skillsGained: ["Machine Learning", "Python", "Statistics"]
    }
  ]

  const stats = [
    { icon: TrendingUp, label: "Average Salary Increase", value: "35%", color: "primary" },
    { icon: Award, label: "Certifications Earned", value: "2,500+", color: "secondary" },
    { icon: Users, label: "Active Learners", value: "10,000+", color: "primary" },
    { icon: Clock, label: "Average Time to Goal", value: "6 months", color: "secondary" }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 gradient-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            See how professionals like you have transformed their careers with GrowWith.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
                             <div className={`w-12 h-12 rounded-lg ${stat.color === 'primary' ? 'bg-teal-100' : 'bg-green-100'} flex items-center justify-center mx-auto mb-3`}>
                 <stat.icon className={`w-6 h-6 ${stat.color === 'primary' ? 'text-teal-600' : 'text-green-600'}`} />
              </div>
              <div className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Testimonial Content */}
          <div className="space-y-8">
            <div className="relative">
              <Quote className="w-8 h-8 text-primary-200 absolute -top-4 -left-2" />
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-gradient-to-r from-teal-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold mr-4">
                    {testimonials[activeTestimonial].avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{testimonials[activeTestimonial].name}</h3>
                    <p className="text-gray-600">{testimonials[activeTestimonial].role} at {testimonials[activeTestimonial].company}</p>
                  </div>
                </div>
                
                <div className="flex items-center mb-4">
                  {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                
                <p className="text-gray-700 text-lg mb-6 italic">
                  "{testimonials[activeTestimonial].text}"
                </p>
                
                <div className="space-y-3">
                                     <div className="flex items-center justify-between p-3 bg-teal-50 rounded-lg">
                     <span className="font-medium text-gray-700">Key Achievement:</span>
                     <span className="text-teal-600 font-semibold">{testimonials[activeTestimonial].achievement}</span>
                  </div>
                                     <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                     <span className="font-medium text-gray-700">Time to Achieve:</span>
                     <span className="text-green-600 font-semibold">{testimonials[activeTestimonial].timeToAchievement}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Testimonial Navigation */}
            <div className="flex justify-center space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    activeTestimonial === index ? 'bg-teal-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Skills Visualization */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Skills Gained by Our Learners</h3>
            
            <div className="space-y-4">
              {testimonials[activeTestimonial].skillsGained.map((skill, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">{skill}</span>
                                         <span className="text-sm text-teal-600 font-semibold">
                       {Math.floor(Math.random() * 40) + 60}% mastery
                     </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                                         <div 
                       className="bg-gradient-to-r from-teal-500 to-green-500 h-2 rounded-full transition-all duration-500"
                       style={{ width: `${Math.floor(Math.random() * 40) + 60}%` }}
                     ></div>
                  </div>
                </div>
              ))}
            </div>

            {/* Success Metrics */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Success Metrics</h4>
              <div className="grid grid-cols-2 gap-4">
                                 <div className="text-center p-3 bg-teal-50 rounded-lg">
                   <div className="text-2xl font-bold text-teal-600">95%</div>
                  <div className="text-sm text-gray-600">Goal Completion</div>
                </div>
                                 <div className="text-center p-3 bg-green-50 rounded-lg">
                   <div className="text-2xl font-bold text-green-600">4.9/5</div>
                  <div className="text-sm text-gray-600">User Rating</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-600">87%</div>
                  <div className="text-sm text-gray-600">Career Growth</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-gray-600">92%</div>
                  <div className="text-sm text-gray-600">Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Write Your Success Story?
            </h3>
            <p className="text-gray-600 mb-6">
              Join thousands of professionals who have already transformed their careers with GrowWith.
            </p>
            <button className="btn-primary">
              Start Your Journey Today
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Testimonials 