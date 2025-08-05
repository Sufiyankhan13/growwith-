import { useState, useRef } from 'react'
import { 
  Upload, 
  FileText, 
  Download, 
  Target, 
  TrendingUp, 
  AlertCircle, 
  CheckCircle,
  Star,
  Lightbulb,
  BarChart3,
  Edit3,
  Eye,
  Share2,
  Zap,
  Award,
  Clock,
  Users
} from 'lucide-react'

const AIResumeAnalyzer = () => {
  const [resumeFile, setResumeFile] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState(null)
  const [selectedJob, setSelectedJob] = useState('')
  const [resumeText, setResumeText] = useState('')
  const [optimizedResume, setOptimizedResume] = useState('')

  const fileInputRef = useRef(null)

  const jobRoles = [
    { id: 'frontend-developer', label: 'Frontend Developer', keywords: ['React', 'JavaScript', 'CSS', 'HTML', 'TypeScript'] },
    { id: 'backend-developer', label: 'Backend Developer', keywords: ['Node.js', 'Python', 'Java', 'SQL', 'APIs'] },
    { id: 'data-scientist', label: 'Data Scientist', keywords: ['Python', 'Machine Learning', 'SQL', 'Statistics', 'Pandas'] },
    { id: 'ux-designer', label: 'UX Designer', keywords: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Wireframing'] },
    { id: 'product-manager', label: 'Product Manager', keywords: ['Product Strategy', 'User Stories', 'Agile', 'Analytics', 'Roadmap'] },
    { id: 'devops-engineer', label: 'DevOps Engineer', keywords: ['Docker', 'Kubernetes', 'CI/CD', 'AWS', 'Linux'] }
  ]

  const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (file) {
      setResumeFile(file)
      const reader = new FileReader()
      reader.onload = (e) => {
        setResumeText(e.target.result)
      }
      reader.readAsText(file)
    }
  }

  const analyzeResume = async () => {
    if (!resumeText || !selectedJob) return

    setIsAnalyzing(true)
    
    // Simulate AI analysis
    setTimeout(() => {
      const selectedRole = jobRoles.find(role => role.id === selectedJob)
      const keywords = selectedRole?.keywords || []
      
      // Simple keyword matching (in real implementation, this would be AI-powered)
      const foundKeywords = keywords.filter(keyword => 
        resumeText.toLowerCase().includes(keyword.toLowerCase())
      )
      
      const missingKeywords = keywords.filter(keyword => 
        !resumeText.toLowerCase().includes(keyword.toLowerCase())
      )

      const analysisResult = {
        score: Math.floor((foundKeywords.length / keywords.length) * 100),
        strengths: [
          'Clear work experience structure',
          'Good use of action verbs',
          'Quantifiable achievements present',
          'Professional formatting'
        ],
        improvements: [
          `Add more ${missingKeywords.slice(0, 3).join(', ')} keywords`,
          'Include more quantifiable metrics',
          'Add a professional summary section',
          'Optimize for ATS (Applicant Tracking System)'
        ],
        suggestions: [
          'Use bullet points for better readability',
          'Include specific project outcomes',
          'Add relevant certifications',
          'Tailor experience descriptions to job requirements'
        ],
        keywords: {
          found: foundKeywords,
          missing: missingKeywords,
          total: keywords.length
        },
        atsScore: Math.floor(Math.random() * 30) + 70,
        readabilityScore: Math.floor(Math.random() * 20) + 80,
        impactScore: Math.floor(Math.random() * 25) + 75,
        sections: {
          contact: { score: 95, issues: [] },
          summary: { score: 60, issues: ['Missing professional summary'] },
          experience: { score: 85, issues: ['Add more quantifiable results'] },
          education: { score: 90, issues: [] },
          skills: { score: 70, issues: ['Missing key technical skills'] }
        }
      }

      setAnalysis(analysisResult)
      setIsAnalyzing(false)
    }, 3000)
  }

  const generateOptimizedResume = () => {
    if (!analysis) return

    const optimized = `
PROFESSIONAL SUMMARY
${selectedJob.replace('-', ' ').toUpperCase()} with X years of experience in ${jobRoles.find(r => r.id === selectedJob)?.keywords.slice(0, 3).join(', ')}. Proven track record of delivering high-quality solutions and driving technical excellence.

WORK EXPERIENCE
[Optimized experience descriptions with quantifiable results and relevant keywords]

SKILLS
${jobRoles.find(r => r.id === selectedJob)?.keywords.join(' • ')}

[Additional optimized content based on AI analysis]
    `.trim()

    setOptimizedResume(optimized)
  }

  const downloadOptimizedResume = () => {
    const blob = new Blob([optimizedResume], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `optimized-resume-${selectedJob}.txt`
    a.click()
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI Resume Analyzer</h1>
        <p className="text-gray-600">Get AI-powered feedback and optimization suggestions for your resume</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Panel */}
        <div className="lg:col-span-2 space-y-6">
          {/* File Upload */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Resume</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Target Job Role</label>
                <select 
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a job role</option>
                  {jobRoles.map(role => (
                    <option key={role.id} value={role.id}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.doc,.docx,.pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-2">
                  Drag and drop your resume here, or{' '}
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="text-blue-600 hover:text-blue-700 font-medium"
                  >
                    browse files
                  </button>
                </p>
                <p className="text-sm text-gray-500">Supports TXT, DOC, DOCX, and PDF files</p>
              </div>

              {resumeFile && (
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">{resumeFile.name}</p>
                      <p className="text-sm text-gray-500">{(resumeFile.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setResumeFile(null)
                      setResumeText('')
                      setAnalysis(null)
                    }}
                    className="text-red-600 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              )}

              <button
                onClick={analyzeResume}
                disabled={!resumeFile || !selectedJob || isAnalyzing}
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                {isAnalyzing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    Analyze Resume
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Analysis Results */}
          {analysis && (
            <>
              {/* Overall Score */}
              <div className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Analysis</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600 mb-1">{analysis.score}%</div>
                    <div className="text-sm text-gray-600">Overall Score</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600 mb-1">{analysis.atsScore}%</div>
                    <div className="text-sm text-gray-600">ATS Score</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600 mb-1">{analysis.readabilityScore}%</div>
                    <div className="text-sm text-gray-600">Readability</div>
                  </div>
                  <div className="text-center p-4 bg-orange-50 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600 mb-1">{analysis.impactScore}%</div>
                    <div className="text-sm text-gray-600">Impact</div>
                  </div>
                </div>

                {/* Section Scores */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Section Analysis</h4>
                  <div className="space-y-3">
                    {Object.entries(analysis.sections).map(([section, data]) => (
                      <div key={section} className="flex items-center justify-between">
                        <span className="text-sm font-medium text-gray-700 capitalize">{section}</span>
                        <div className="flex items-center gap-3">
                          <div className="w-24 bg-gray-200 rounded-full h-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${data.score}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-semibold text-gray-900">{data.score}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Keywords Analysis */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Keywords Analysis</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="text-sm font-medium text-green-700 mb-2 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Found Keywords ({analysis.keywords.found.length})
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {analysis.keywords.found.map((keyword, index) => (
                          <span key={index} className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="text-sm font-medium text-orange-700 mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Missing Keywords ({analysis.keywords.missing.length})
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {analysis.keywords.missing.map((keyword, index) => (
                          <span key={index} className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded">
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detailed Feedback */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card p-6">
                  <h4 className="font-semibold text-green-700 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Strengths
                  </h4>
                  <ul className="space-y-2">
                    {analysis.strengths.map((strength, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                        {strength}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="card p-6">
                  <h4 className="font-semibold text-orange-700 mb-3 flex items-center gap-2">
                    <AlertCircle className="w-5 h-5" />
                    Areas for Improvement
                  </h4>
                  <ul className="space-y-2">
                    {analysis.improvements.map((improvement, index) => (
                      <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                        {improvement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Suggestions */}
              <div className="card p-6">
                <h4 className="font-semibold text-blue-700 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  AI Suggestions
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {analysis.suggestions.map((suggestion, index) => (
                    <div key={index} className="p-3 bg-blue-50 rounded-lg">
                      <p className="text-sm text-blue-800">{suggestion}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optimize Button */}
              <div className="card p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Get Optimized Resume</h4>
                    <p className="text-sm text-gray-600">AI will generate an optimized version based on the analysis</p>
                  </div>
                  <button
                    onClick={generateOptimizedResume}
                    className="btn-primary flex items-center gap-2"
                  >
                    <Edit3 className="w-4 h-4" />
                    Optimize Resume
                  </button>
                </div>
              </div>

              {/* Optimized Resume */}
              {optimizedResume && (
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-900">Optimized Resume</h4>
                    <button
                      onClick={downloadOptimizedResume}
                      className="btn-secondary flex items-center gap-2"
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <pre className="text-sm text-gray-800 whitespace-pre-wrap">{optimizedResume}</pre>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Tips */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resume Tips</h3>
            <div className="space-y-3">
              <div className="p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Use action verbs</strong> to start bullet points
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Include quantifiable results</strong> and metrics
                </p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <p className="text-sm text-purple-800">
                  <strong>Tailor keywords</strong> to the job description
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <p className="text-sm text-orange-800">
                  <strong>Keep it concise</strong> - 1-2 pages maximum
                </p>
              </div>
            </div>
          </div>

          {/* ATS Optimization */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">ATS Optimization</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Use standard fonts (Arial, Calibri)</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Avoid tables and graphics</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Include relevant keywords</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span className="text-sm text-gray-600">Use clear section headings</span>
              </div>
            </div>
          </div>

          {/* Statistics */}
          <div className="card p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">ATS Rejection Rate</span>
                <span className="font-semibold text-red-600">75%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Average Review Time</span>
                <span className="font-semibold text-gray-900">6 seconds</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Keywords Importance</span>
                <span className="font-semibold text-green-600">80%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIResumeAnalyzer 