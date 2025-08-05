import { useState } from 'react'
import { Search, Filter, Download, Calendar, User, Tag, BookOpen, Video, FileText } from 'lucide-react'

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activeFilter, setActiveFilter] = useState('all')

  const filters = [
    { id: 'all', label: 'All', icon: BookOpen },
    { id: 'articles', label: 'Articles', icon: FileText },
    { id: 'videos', label: 'Videos', icon: Video },
    { id: 'guides', label: 'Guides', icon: BookOpen }
  ]

  const resources = [
    {
      id: 1,
      title: "The Complete Guide to React Hooks",
      type: "guide",
      author: "Sarah Johnson",
      date: "2024-01-15",
      readTime: "15 min",
      tags: ["React", "JavaScript", "Frontend"],
      description: "Master React Hooks with this comprehensive guide covering useState, useEffect, and custom hooks.",
      downloads: 1250,
      image: "📚"
    },
    {
      id: 2,
      title: "AI in Modern Web Development",
      type: "article",
      author: "Michael Chen",
      date: "2024-01-12",
      readTime: "8 min",
      tags: ["AI", "Web Development", "Technology"],
      description: "Explore how artificial intelligence is transforming the way we build and maintain web applications.",
      downloads: 890,
      image: "🤖"
    },
    {
      id: 3,
      title: "TypeScript Best Practices",
      type: "video",
      author: "Emily Rodriguez",
      date: "2024-01-10",
      readTime: "25 min",
      tags: ["TypeScript", "JavaScript", "Best Practices"],
      description: "Learn the essential TypeScript patterns and practices that will make your code more robust.",
      downloads: 2100,
      image: "🎥"
    },
    {
      id: 4,
      title: "Building Scalable APIs with Node.js",
      type: "guide",
      author: "David Kim",
      date: "2024-01-08",
      readTime: "20 min",
      tags: ["Node.js", "API", "Backend"],
      description: "A step-by-step guide to building production-ready APIs that can handle millions of requests.",
      downloads: 1560,
      image: "🔧"
    },
    {
      id: 5,
      title: "CSS Grid vs Flexbox: When to Use What",
      type: "article",
      author: "Lisa Wang",
      date: "2024-01-05",
      readTime: "12 min",
      tags: ["CSS", "Layout", "Frontend"],
      description: "Understand the differences between CSS Grid and Flexbox and choose the right tool for your layout needs.",
      downloads: 980,
      image: "🎨"
    },
    {
      id: 6,
      title: "Machine Learning for Beginners",
      type: "video",
      author: "Alex Thompson",
      date: "2024-01-03",
      readTime: "45 min",
      tags: ["Machine Learning", "Python", "AI"],
      description: "Start your machine learning journey with this beginner-friendly introduction to core concepts.",
      downloads: 3200,
      image: "🧠"
    }
  ]

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesFilter = activeFilter === 'all' || resource.type === activeFilter
    
    return matchesSearch && matchesFilter
  })

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Resource Center
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access our library of articles, guides, videos, and resources to accelerate your learning journey.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-12">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>
            
            {/* Download All Button */}
            <button className="btn-secondary flex items-center">
              <Download className="w-4 h-4 mr-2" />
              Download All
            </button>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center px-4 py-2 rounded-lg font-medium transition-colors ${
                  activeFilter === filter.id
                    ? 'bg-primary-500 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <filter.icon className="w-4 h-4 mr-2" />
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Resources Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => (
            <div key={resource.id} className="card p-6 group">
              <div className="flex items-center justify-between mb-4">
                <div className="text-3xl">{resource.image}</div>
                <div className="flex items-center text-sm text-gray-500">
                  <Download className="w-4 h-4 mr-1" />
                  {resource.downloads}
                </div>
              </div>
              
              <div className="mb-4">
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                                     resource.type === 'guide' ? 'bg-teal-100 text-teal-700' :
                   resource.type === 'video' ? 'bg-green-100 text-green-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {resource.type.charAt(0).toUpperCase() + resource.type.slice(1)}
                </span>
              </div>
              
                             <h3 className="text-xl font-semibold text-gray-900 mb-3 group-hover:text-teal-600 transition-colors">
                {resource.title}
              </h3>
              
              <p className="text-gray-600 mb-4 line-clamp-3">
                {resource.description}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {resource.tags.map((tag, index) => (
                  <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <User className="w-4 h-4 mr-1" />
                  {resource.author}
                </div>
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-1" />
                  {new Date(resource.date).toLocaleDateString()}
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">{resource.readTime} read</span>
                <button className="btn-primary text-sm py-2 px-4">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-20">
                     <div className="bg-gradient-to-r from-teal-50 to-green-50 rounded-2xl p-8 lg:p-12">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Stay Updated with Latest Resources
              </h3>
              <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
                Get notified when we publish new articles, guides, and videos. Join our community of learners.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <button className="btn-primary">
                  Subscribe
                </button>
              </div>
              
              <p className="text-sm text-gray-500 mt-4">
                No spam, unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Blog 