import { Heart, Target, Users, Award, Globe, Zap } from 'lucide-react'

const AboutUs = () => {
  const values = [
    {
      icon: Heart,
      title: "Passion for Learning",
      description: "We believe everyone deserves access to quality education and growth opportunities.",
      color: "primary"
    },
    {
      icon: Target,
      title: "Results-Driven",
      description: "We focus on measurable outcomes and real career advancement for our learners.",
      color: "secondary"
    },
    {
      icon: Users,
      title: "Community First",
      description: "Building a supportive network of learners who help each other succeed.",
      color: "primary"
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to delivering the highest quality learning experiences and content.",
      color: "secondary"
    }
  ]

  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "CEO & Founder",
      bio: "Former Google engineer with 15+ years in edtech. Passionate about democratizing education.",
      avatar: "SC"
    },
    {
      name: "Michael Rodriguez",
      role: "CTO",
      bio: "AI/ML expert who has built learning platforms used by millions of students worldwide.",
      avatar: "MR"
    },
    {
      name: "Emily Watson",
      role: "Head of Product",
      bio: "UX designer turned product leader with deep expertise in user-centered learning design.",
      avatar: "EW"
    },
    {
      name: "David Kim",
      role: "Head of Content",
      bio: "Former university professor with 20+ years creating engaging educational content.",
      avatar: "DK"
    }
  ]

  const stats = [
    { icon: Users, label: "Active Learners", value: "10,000+", color: "primary" },
    { icon: Globe, label: "Countries Reached", value: "50+", color: "secondary" },
    { icon: Award, label: "Certifications Issued", value: "2,500+", color: "primary" },
    { icon: Zap, label: "Success Rate", value: "95%", color: "secondary" }
  ]

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 gradient-bg">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About GrowWith
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We're on a mission to democratize professional development and make career growth accessible to everyone.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="card p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 mb-6">
              To empower professionals worldwide with the skills, knowledge, and confidence they need to advance their careers and achieve their dreams.
            </p>
            <p className="text-gray-600">
              We believe that continuous learning is the key to personal and professional success, and we're committed to making that journey as effective and enjoyable as possible.
            </p>
          </div>
          
          <div className="card p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 mb-6">
              A world where everyone has access to personalized, high-quality education that adapts to their unique needs and accelerates their career growth.
            </p>
            <p className="text-gray-600">
              We envision a future where learning is not just a means to an end, but a continuous, engaging journey that enriches both professional and personal lives.
            </p>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Our Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="card p-6 text-center">
                               <div className={`w-12 h-12 rounded-lg ${value.color === 'primary' ? 'bg-teal-100' : 'bg-green-100'} flex items-center justify-center mx-auto mb-4`}>
                 <value.icon className={`w-6 h-6 ${value.color === 'primary' ? 'text-teal-600' : 'text-green-600'}`} />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-12">Meet Our Team</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <div key={index} className="card p-6 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                  {member.avatar}
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h4>
                                 <p className="text-teal-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mb-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                               <div className={`w-12 h-12 rounded-lg ${stat.color === 'primary' ? 'bg-teal-100' : 'bg-green-100'} flex items-center justify-center mx-auto mb-3`}>
                 <stat.icon className={`w-6 h-6 ${stat.color === 'primary' ? 'text-teal-600' : 'text-green-600'}`} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Story */}
        <div className="card p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Story</h3>
              <p className="text-gray-600 mb-4">
                GrowWith was born from a simple observation: traditional education systems weren't keeping pace with the rapidly evolving job market. 
                Professionals needed a more flexible, personalized approach to skill development.
              </p>
              <p className="text-gray-600 mb-4">
                Founded in 2020 by a team of educators, engineers, and career development experts, we set out to create a platform that would 
                revolutionize how people learn and grow in their careers.
              </p>
              <p className="text-gray-600">
                Today, we're proud to serve thousands of learners worldwide, helping them achieve their career goals and unlock their full potential.
              </p>
            </div>
                           <div className="bg-gradient-to-br from-teal-100 to-green-100 rounded-xl p-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Platform Launch</span>
                  <span className="text-sm font-bold text-teal-600">2020</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-teal-500 to-green-500 h-2 rounded-full" style={{ width: '100%' }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">First 1,000 Users</span>
                  <span className="text-sm font-bold text-teal-600">2021</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-teal-500 to-green-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">AI Integration</span>
                  <span className="text-sm font-bold text-teal-600">2022</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-teal-500 to-green-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Global Expansion</span>
                  <span className="text-sm font-bold text-teal-600">2023</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-gradient-to-r from-teal-500 to-green-500 h-2 rounded-full" style={{ width: '25%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutUs 