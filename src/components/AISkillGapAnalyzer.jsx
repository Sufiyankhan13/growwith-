import { useState } from 'react'
import { 
  Brain, 
  Target, 
  TrendingUp, 
  BookOpen, 
  Clock, 
  Star, 
  CheckCircle, 
  AlertCircle,
  Lightbulb,
  BarChart3,
  Play,
  Award,
  Users,
  Calendar,
  Zap,
  ArrowRight,
  Download,
  Share2
} from 'lucide-react'

const AISkillGapAnalyzer = () => {
  const [selectedRole, setSelectedRole] = useState('')
  const [userSkills, setUserSkills] = useState([])
  const [analysis, setAnalysis] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [selectedSkill, setSelectedSkill] = useState(null)

  const roles = [
    {
      id: 'frontend-developer',
      label: 'Frontend Developer',
      icon: '💻',
      requiredSkills: [
        { name: 'HTML/CSS', level: 'Advanced', importance: 95, marketDemand: 90 },
        { name: 'JavaScript', level: 'Advanced', importance: 98, marketDemand: 95 },
        { name: 'React', level: 'Intermediate', importance: 85, marketDemand: 88 },
        { name: 'TypeScript', level: 'Intermediate', importance: 75, marketDemand: 82 },
        { name: 'CSS Frameworks', level: 'Intermediate', importance: 70, marketDemand: 75 },
        { name: 'Version Control', level: 'Intermediate', importance: 80, marketDemand: 85 },
        { name: 'Testing', level: 'Intermediate', importance: 65, marketDemand: 70 },
        { name: 'Performance Optimization', level: 'Intermediate', importance: 60, marketDemand: 65 }
      ]
    },
    {
      id: 'backend-developer',
      label: 'Backend Developer',
      icon: '⚙️',
      requiredSkills: [
        { name: 'Node.js', level: 'Advanced', importance: 90, marketDemand: 88 },
        { name: 'Python', level: 'Advanced', importance: 85, marketDemand: 90 },
        { name: 'SQL', level: 'Advanced', importance: 95, marketDemand: 92 },
        { name: 'APIs', level: 'Advanced', importance: 90, marketDemand: 88 },
        { name: 'Database Design', level: 'Intermediate', importance: 80, marketDemand: 85 },
        { name: 'Cloud Services', level: 'Intermediate', importance: 75, marketDemand: 82 },
        { name: 'Security', level: 'Intermediate', importance: 70, marketDemand: 75 },
        { name: 'Microservices', level: 'Intermediate', importance: 65, marketDemand: 70 }
      ]
    },
    {
      id: 'data-scientist',
      label: 'Data Scientist',
      icon: '📊',
      requiredSkills: [
        { name: 'Python', level: 'Advanced', importance: 98, marketDemand: 95 },
        { name: 'Machine Learning', level: 'Advanced', importance: 95, marketDemand: 92 },
        { name: 'Statistics', level: 'Advanced', importance: 90, marketDemand: 88 },
        { name: 'SQL', level: 'Intermediate', importance: 85, marketDemand: 90 },
        { name: 'Data Visualization', level: 'Intermediate', importance: 80, marketDemand: 85 },
        { name: 'Deep Learning', level: 'Intermediate', importance: 75, marketDemand: 80 },
        { name: 'Big Data', level: 'Intermediate', importance: 70, marketDemand: 75 },
        { name: 'Data Engineering', level: 'Intermediate', importance: 65, marketDemand: 70 }
      ]
    }
  ]

  const skillLevels = [
    { id: 'beginner', label: 'Beginner', color: 'red', percentage: 25 },
    { id: 'intermediate', label: 'Intermediate', color: 'yellow', percentage: 50 },
    { id: 'advanced', label: 'Advanced', color: 'green', percentage: 75 },
    { id: 'expert', label: 'Expert', color: 'blue', percentage: 100 }
  ]

  const analyzeSkillGap = () => {
    if (!selectedRole || userSkills.length === 0) return

    setIsAnalyzing(true)

    setTimeout(() => {
      const role = roles.find(r => r.id === selectedRole)
      const requiredSkills = role.requiredSkills

      // Simulate skill assessment
      const skillAssessment = requiredSkills.map(skill => {
        const userSkill = userSkills.find(us => us.name === skill.name)
        const userLevel = userSkill ? userSkill.level : 'beginner'
        const userPercentage = skillLevels.find(sl => sl.id === userLevel)?.percentage || 0
        const requiredPercentage = skillLevels.find(sl => sl.id === skill.level)?.percentage || 50
        
        const gap = Math.max(0, requiredPercentage - userPercentage)
        const status = gap === 0 ? 'met' : gap <= 25 ? 'close' : 'gap'

        return {
          ...skill,
          userLevel,
          userPercentage,
          gap,
          status,
          priority: skill.importance * (gap / 100)
        }
      })

      const analysisResult = {
        overallScore: Math.round((skillAssessment.filter(s => s.status === 'met').length / skillAssessment.length) * 100),
        totalGaps: skillAssessment.filter(s => s.status !== 'met').length,
        criticalGaps: skillAssessment.filter(s => s.priority > 70).length,
        estimatedTimeToTarget: Math.round(skillAssessment.reduce((acc, skill) => acc + skill.gap, 0) / 10),
        recommendations: skillAssessment
          .filter(s => s.status !== 'met')
          .sort((a, b) => b.priority - a.priority)
          .slice(0, 5),
        skillAssessment
      }

      setAnalysis(analysisResult)
      setIsAnalyzing(false)
    }, 2000)
  }

  const addSkill = (skillName) => {
    if (!userSkills.find(s => s.name === skillName)) {
      setUserSkills([...userSkills, { name: skillName, level: 'beginner' }])
    }
  }

  const updateSkillLevel = (skillName, level) => {
    setUserSkills(userSkills.map(skill => 
      skill.name === skillName ? { ...skill, level } : skill
    ))
  }

  const removeSkill = (skillName) => {
    setUserSkills(userSkills.filter(skill => skill.name !== skillName))
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'met': return 'text-green-600 bg-green-100'
      case 'close': return 'text-yellow-600 bg-yellow-100'
      case 'gap': return 'text-red-600 bg-red-100'
      default: return 'text-gray-600 bg-gray-100'
    }
  }

  const getStatusLabel = (status) => {
    switch (status) {
      case 'met': return 'Met'
      case 'close': return 'Close'
      case 'gap': return 'Gap'
      default: return 'Unknown'
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Skill Gap Analyzer</h1>
        <p className="text-gray-600">Identify skill gaps and get personalized learning recommendations</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Configuration */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Target Role</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {roles.map(role => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    selectedRole === role.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="text-2xl mb-2">{role.icon}</div>
                  <div className="font-medium text-gray-900">{role.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Skills Assessment */}
          {selectedRole && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Skills Assessment</h3>
              
              {userSkills.length === 0 ? (
                <div className="text-center py-8">
                  <Brain className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 mb-4">Add your current skills to get started</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {roles.find(r => r.id === selectedRole)?.requiredSkills.slice(0, 6).map(skill => (
                      <button
                        key={skill.name}
                        onClick={() => addSkill(skill.name)}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200"
                      >
                        + {skill.name}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {userSkills.map(skill => (
                    <div key={skill.name} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-gray-900">{skill.name}</span>
                          <button
                            onClick={() => removeSkill(skill.name)}
                            className="text-red-600 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                        <div className="flex gap-2">
                          {skillLevels.map(level => (
                            <button
                              key={level.id}
                              onClick={() => updateSkillLevel(skill.name, level.id)}
                              className={`px-2 py-1 text-xs rounded ${
                                skill.level === level.id
                                  ? 'bg-blue-500 text-white'
                                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                              }`}
                            >
                              {level.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex flex-wrap gap-2 mt-4">
                    {roles.find(r => r.id === selectedRole)?.requiredSkills
                      .filter(skill => !userSkills.find(us => us.name === skill.name))
                      .slice(0, 4)
                      .map(skill => (
                        <button
                          key={skill.name}
                          onClick={() => addSkill(skill.name)}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200"
                        >
                          + {skill.name}
                        </button>
                      ))
                    }
                  </div>
                </div>
              )}

              {userSkills.length > 0 && (
                <button
                  onClick={analyzeSkillGap}
                  disabled={isAnalyzing}
                  className="w-full btn-primary flex items-center justify-center gap-2 mt-6"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Zap className="w-4 h-4" />
                      Analyze Skill Gap
                    </>
                  )}
                </button>
              )}
            </div>
          )}

          {/* Analysis Results */}
          {analysis && (
            <>
              {/* Overall Score */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Skill Gap Analysis</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{analysis.overallScore}%</div>
                    <div className="text-sm text-gray-600">Overall Score</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600 mb-1">{analysis.totalGaps}</div>
                    <div className="text-sm text-gray-600">Skill Gaps</div>
                  </div>
                  <div className="text-center p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-600 mb-1">{analysis.criticalGaps}</div>
                    <div className="text-sm text-gray-600">Critical Gaps</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">{analysis.estimatedTimeToTarget}</div>
                    <div className="text-sm text-gray-600">Weeks to Target</div>
                  </div>
                </div>

                {/* Skill Assessment */}
                <div className="space-y-3">
                  {analysis.skillAssessment.map(skill => (
                    <div key={skill.name} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="font-medium text-gray-900">{skill.name}</span>
                          <span className={`px-2 py-1 text-xs rounded ${getStatusColor(skill.status)}`}>
                            {getStatusLabel(skill.status)}
                          </span>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Market Demand</div>
                          <div className="font-semibold text-gray-900">{skill.marketDemand}%</div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Your Level: {skill.userLevel}</span>
                          <span>Required: {skill.level}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                            style={{ width: `${skill.userPercentage}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>Current: {skill.userPercentage}%</span>
                          <span>Target: {skillLevels.find(sl => sl.id === skill.level)?.percentage}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommendations */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendations</h3>
                <div className="space-y-4">
                  {analysis.recommendations.map((skill, index) => (
                    <div key={skill.name} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-gray-900">{skill.name}</h4>
                          <p className="text-sm text-gray-600">Priority: {Math.round(skill.priority)}/100</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-gray-600">Gap</div>
                          <div className="font-semibold text-red-600">{skill.gap}%</div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-3 bg-blue-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <BookOpen className="w-4 h-4 text-blue-600" />
                            <span className="text-sm font-medium text-blue-700">Learning Path</span>
                          </div>
                          <p className="text-xs text-blue-600">Complete {skill.name} course</p>
                        </div>
                        <div className="p-3 bg-green-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Clock className="w-4 h-4 text-green-600" />
                            <span className="text-sm font-medium text-green-700">Time Estimate</span>
                          </div>
                          <p className="text-xs text-green-600">{Math.ceil(skill.gap / 10)} weeks</p>
                        </div>
                        <div className="p-3 bg-purple-50 rounded-lg">
                          <div className="flex items-center gap-2 mb-1">
                            <Star className="w-4 h-4 text-purple-600" />
                            <span className="text-sm font-medium text-purple-700">Market Value</span>
                          </div>
                          <p className="text-xs text-purple-600">+${Math.round(skill.marketDemand * 100)}/year</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          {analysis && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Skills Assessed</span>
                  <span className="font-semibold">{analysis.skillAssessment.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Skills Met</span>
                  <span className="font-semibold text-green-600">
                    {analysis.skillAssessment.filter(s => s.status === 'met').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Skills Close</span>
                  <span className="font-semibold text-yellow-600">
                    {analysis.skillAssessment.filter(s => s.status === 'close').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Skills Gap</span>
                  <span className="font-semibold text-red-600">
                    {analysis.skillAssessment.filter(s => s.status === 'gap').length}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Learning Tips */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Learning Tips</h3>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Focus on high-priority skills</strong> first for maximum impact
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Practice regularly</strong> to build muscle memory
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-800">
                  <strong>Build projects</strong> to demonstrate your skills
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-orange-800">
                  <strong>Track your progress</strong> to stay motivated
                </p>
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Market Insights</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Avg. Salary Increase</span>
                <span className="font-semibold text-green-600">+15%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Job Market Growth</span>
                <span className="font-semibold text-blue-600">+22%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Skill Premium</span>
                <span className="font-semibold text-purple-600">+$12K</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AISkillGapAnalyzer 