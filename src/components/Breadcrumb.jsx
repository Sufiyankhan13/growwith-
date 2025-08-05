import { ChevronRight, Home } from 'lucide-react'

const Breadcrumb = ({ items }) => {
  return (
    <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-4">
      <button className="flex items-center space-x-1 hover:text-blue-600 transition-colors">
        <Home className="w-4 h-4" />
        <span>Home</span>
      </button>
      {items.map((item, index) => (
        <div key={index} className="flex items-center space-x-2">
          <ChevronRight className="w-4 h-4" />
          {index === items.length - 1 ? (
            <span className="text-gray-900 font-medium">{item.label}</span>
          ) : (
            <button 
              className="hover:text-blue-600 transition-colors"
              onClick={item.onClick}
            >
              {item.label}
            </button>
          )}
        </div>
      ))}
    </nav>
  )
}

export default Breadcrumb 