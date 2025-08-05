import { useState, useRef, useEffect } from 'react'
import { 
  Mic, 
  MicOff, 
  Play, 
  Pause, 
  RotateCcw, 
  Download, 
  MessageCircle,
  Brain,
  TrendingUp,
  Target,
  Clock,
  Star,
  CheckCircle,
  AlertCircle,
  Lightbulb
} from 'lucide-react'

const AIInterviewAssistant = () => {
  const [isRecording, setIsRecording] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState('')
  const [userResponse, setUserResponse] = useState('')
  const [aiFeedback, setAiFeedback] = useState(null)
  const [interviewScore, setInterviewScore] = useState(null)
  const [suggestedQuestions, setSuggestedQuestions] = useState([])
  const [sessionHistory, setSessionHistory] = useState([])
  const [selectedRole, setSelectedRole] = useState('frontend-developer')
  const [interviewMode, setInterviewMode] = useState('technical')

  const mediaRecorderRef = useRef(null)
  const audioChunksRef = useRef([])

  const roles = [
    { id: 'frontend-developer', label: 'Frontend Developer', icon: '💻' },
    { id: 'backend-developer', label: 'Backend Developer', icon: '⚙️' },
    { id: 'data-scientist', label: 'Data Scientist', icon: '📊' },
    { id: 'ux-designer', label: 'UX Designer', icon: '🎨' },
    { id: 'product-manager', label: 'Product Manager', icon: '📋' },
    { id: 'devops-engineer', label: 'DevOps Engineer', icon: '🚀' }
  ]

  const interviewModes = [
    { id: 'technical', label: 'Technical Interview', icon: Target },
    { id: 'behavioral', label: 'Behavioral Interview', icon: MessageCircle },
    { id: 'system-design', label: 'System Design', icon: Brain },
    { id: 'mock-interview', label: 'Mock Interview', icon: Play }
  ]

  // Sample AI-generated questions based on role and mode
  const generateQuestions = () => {
    const questions = {
      'frontend-developer': {
        'technical': [
          'Explain the difference between React hooks and class components.',
          'How would you optimize the performance of a React application?',
          'Describe the Virtual DOM and how it works.',
          'What are the benefits of using TypeScript in frontend development?'
        ],
        'behavioral': [
          'Tell me about a challenging project you worked on.',
          'How do you handle disagreements with team members?',
          'Describe a time when you had to learn a new technology quickly.'
        ]
      },
      'backend-developer': {
        'technical': [
          'Explain the difference between REST and GraphQL APIs.',
          'How would you design a scalable database architecture?',
          'What are the trade-offs between SQL and NoSQL databases?',
          'How do you handle authentication and authorization?'
        ],
        'behavioral': [
          'How do you approach debugging complex issues?',
          'Tell me about a time you improved system performance.',
          'How do you stay updated with new technologies?'
        ]
      }
    }
    
    return questions[selectedRole]?.[interviewMode] || [
      'Tell me about your experience with this role.',
      'What are your strengths and weaknesses?',
      'Where do you see yourself in 5 years?'
    ]
  }

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)
      audioChunksRef.current = []

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data)
      }

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' })
        analyzeResponse(audioBlob)
      }

      mediaRecorderRef.current.start()
      setIsRecording(true)
      setCurrentQuestion(generateQuestions()[Math.floor(Math.random() * generateQuestions().length)])
    } catch (error) {
      console.error('Error accessing microphone:', error)
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop()
      setIsRecording(false)
      setIsAnalyzing(true)
    }
  }

  const analyzeResponse = async (audioBlob) => {
    // Simulate AI analysis
    setTimeout(() => {
      const feedback = {
        score: Math.floor(Math.random() * 30) + 70, // 70-100
        strengths: [
          'Good technical knowledge',
          'Clear communication',
          'Structured thinking'
        ],
        improvements: [
          'Provide more specific examples',
          'Explain technical concepts more clearly',
          'Show more enthusiasm'
        ],
        suggestions: [
          'Use the STAR method for behavioral questions',
          'Include metrics and quantifiable results',
          'Practice explaining complex topics simply'
        ],
        keywords: ['React', 'JavaScript', 'Performance', 'Optimization'],
        confidence: Math.floor(Math.random() * 30) + 70,
        timeSpent: Math.floor(Math.random() * 60) + 30
      }

      setAiFeedback(feedback)
      setInterviewScore(feedback.score)
      setIsAnalyzing(false)

      // Add to session history
      setSessionHistory(prev => [...prev, {
        question: currentQuestion,
        response: 'Audio response recorded',
        feedback: feedback,
        timestamp: new Date().toISOString()
      }])

      // Generate follow-up questions
      setSuggestedQuestions([
        'Can you elaborate on your experience with React hooks?',
        'How would you handle state management in a large application?',
        'What testing strategies do you use for frontend code?'
      ])
    }, 3000)
  }

  const resetSession = () => {
    setAiFeedback(null)
    setInterviewScore(null)
    setCurrentQuestion('')
    setUserResponse('')
    setSuggestedQuestions([])
    setSessionHistory([])
  }

  const downloadReport = () => {
    const report = {
      role: selectedRole,
      mode: interviewMode,
      score: interviewScore,
      feedback: aiFeedback,
      history: sessionHistory,
      timestamp: new Date().toISOString()
    }

    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `interview-report-${Date.now()}.json`
    a.click()
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Interview Assistant</h1>
        <p className="text-gray-600">Practice interviews with AI-powered feedback and real-time analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Interview Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* Configuration */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Interview Configuration</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Role</label>
                <select 
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {roles.map(role => (
                    <option key={role.id} value={role.id}>
                      {role.icon} {role.label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Interview Mode</label>
                <select 
                  value={interviewMode}
                  onChange={(e) => setInterviewMode(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {interviewModes.map(mode => (
                    <option key={mode.id} value={mode.id}>
                      {mode.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Current Question */}
          {currentQuestion && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Current Question</h3>
              <div className="bg-blue-50 p-4 rounded-lg">
                <p className="text-gray-900 font-medium">{currentQuestion}</p>
              </div>
            </div>
          )}

          {/* Recording Controls */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recording</h3>
            <div className="flex items-center justify-center gap-4">
              {!isRecording ? (
                <button
                  onClick={startRecording}
                  className="btn-primary flex items-center gap-2 px-6 py-3"
                >
                  <Mic className="w-5 h-5" />
                  Start Recording
                </button>
              ) : (
                <button
                  onClick={stopRecording}
                  className="btn-secondary flex items-center gap-2 px-6 py-3"
                >
                  <MicOff className="w-5 h-5" />
                  Stop Recording
                </button>
              )}
              
              <button
                onClick={resetSession}
                className="btn-secondary flex items-center gap-2 px-6 py-3"
              >
                <RotateCcw className="w-5 h-5" />
                Reset Session
              </button>
            </div>

            {isAnalyzing && (
              <div className="mt-4 text-center">
                <div className="inline-flex items-center gap-2 text-blue-600">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  AI is analyzing your response...
                </div>
              </div>
            )}
          </div>

          {/* AI Feedback */}
          {aiFeedback && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Analysis</h3>
              
              {/* Score */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Score</span>
                  <span className="text-2xl font-bold text-blue-600">{aiFeedback.score}/100</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-blue-500 h-3 rounded-full transition-all duration-500"
                    style={{ width: `${aiFeedback.score}%` }}
                  ></div>
                </div>
              </div>

              {/* Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Clock className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-600">Time</span>
                  </div>
                  <p className="font-semibold text-gray-900">{aiFeedback.timeSpent}s</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Star className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-600">Confidence</span>
                  </div>
                  <p className="font-semibold text-gray-900">{aiFeedback.confidence}%</p>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Target className="w-4 h-4 text-gray-600" />
                    <span className="text-sm text-gray-600">Keywords</span>
                  </div>
                  <p className="font-semibold text-gray-900">{aiFeedback.keywords.length}</p>
                </div>
              </div>

              {/* Detailed Feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    Strengths
                  </h4>
                  <ul className="space-y-1">
                    {aiFeedback.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold text-orange-700 mb-2 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" />
                    Areas for Improvement
                  </h4>
                  <ul className="space-y-1">
                    {aiFeedback.improvements.map((improvement, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Suggestions */}
              <div className="mt-6">
                <h4 className="font-semibold text-blue-700 mb-2 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  Suggestions
                </h4>
                <ul className="space-y-1">
                  {aiFeedback.suggestions.map((suggestion, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      {suggestion}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Keywords */}
              <div className="mt-6">
                <h4 className="font-semibold text-gray-900 mb-2">Key Topics Mentioned</h4>
                <div className="flex flex-wrap gap-2">
                  {aiFeedback.keywords.map((keyword, index) => (
                    <span key={index} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Suggested Follow-up Questions */}
          {suggestedQuestions.length > 0 && (
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Suggested Follow-up Questions</h3>
              <div className="space-y-3">
                {suggestedQuestions.map((question, index) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors">
                    <p className="text-gray-900">{question}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Session Stats */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Questions Answered</span>
                <span className="font-semibold">{sessionHistory.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Average Score</span>
                <span className="font-semibold">
                  {sessionHistory.length > 0 
                    ? Math.round(sessionHistory.reduce((acc, item) => acc + item.feedback.score, 0) / sessionHistory.length)
                    : 0
                  }/100
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Total Time</span>
                <span className="font-semibold">
                  {sessionHistory.length > 0 
                    ? Math.round(sessionHistory.reduce((acc, item) => acc + item.feedback.timeSpent, 0) / 60)
                    : 0
                  } min
                </span>
              </div>
            </div>
          </div>

          {/* Session History */}
          <div className="card p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Session History</h3>
              <button
                onClick={downloadReport}
                className="btn-secondary text-sm flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                Download Report
              </button>
            </div>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {sessionHistory.map((session, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900 mb-1">
                    Q{index + 1}: {session.question.substring(0, 50)}...
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">
                      {new Date(session.timestamp).toLocaleTimeString()}
                    </span>
                    <span className="text-sm font-semibold text-blue-600">
                      {session.feedback.score}/100
                    </span>
                  </div>
                </div>
              ))}
              {sessionHistory.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">
                  No questions answered yet
                </p>
              )}
            </div>
          </div>

          {/* AI Tips */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Tips</h3>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Speak clearly</strong> and at a moderate pace for better analysis
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Use specific examples</strong> to demonstrate your experience
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-800">
                  <strong>Structure your answers</strong> using the STAR method
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIInterviewAssistant 