import { useState } from 'react'
import { AlertCircle, CheckCircle, XCircle, TrendingUp, Lightbulb, Target, MessageCircle, X } from 'lucide-react'

const RejectionFeedback = () => {
  const [selectedApplication, setSelectedApplication] = useState(null)
  const [showFeedback, setShowFeedback] = useState(false)

  // Sample rejection data
  const rejectedApplications = [
    {
      id: 1,
      job: {
        title: 'Senior Frontend Developer',
        company: 'TechCorp Inc.',
        appliedDate: '2024-01-10',
        rejectedDate: '2024-01-15'
      },
      feedback: {
        overall: 'not_selected',
        technical: {
          score: 3.2,
          strengths: ['Good React fundamentals', 'Clean code structure'],
          weaknesses: ['Limited experience with large-scale applications', 'Weak system design knowledge'],
          suggestions: ['Practice system design questions', 'Build larger projects', 'Learn about performance optimization']
        },
        communication: {
          score: 4.1,
          strengths: ['Clear and articulate', 'Good problem-solving approach'],
          weaknesses: ['Could improve technical explanation depth'],
          suggestions: ['Practice explaining complex technical concepts', 'Prepare more detailed responses']
        },
        experience: {
          score: 2.8,
          strengths: ['Relevant project experience'],
          weaknesses: ['Limited senior-level experience', 'No team leadership experience'],
          suggestions: ['Take on more leadership roles', 'Contribute to open source projects', 'Seek mentorship opportunities']
        },
        generalFeedback: 'While you have solid technical skills, the role requires more senior-level experience and system design capabilities. Focus on building larger applications and practicing system design interviews.',
        nextSteps: [
          'Practice system design questions regularly',
          'Build a large-scale application as a portfolio project',
          'Seek opportunities to lead small teams or projects',
          'Improve your knowledge of performance optimization techniques'
        ]
      }
    },
    {
      id: 2,
      job: {
        title: 'Data Scientist',
        company: 'DataFlow Analytics',
        appliedDate: '2024-01-08',
        rejectedDate: '2024-01-12'
      },
      feedback: {
        overall: 'not_selected',
        technical: {
          score: 4.3,
          strengths: ['Strong Python skills', 'Good understanding of ML algorithms'],
          weaknesses: ['Limited production ML experience', 'Weak on MLOps'],
          suggestions: ['Learn about ML deployment and monitoring', 'Practice with real-world datasets']
        },
        communication: {
          score: 3.7,
          strengths: ['Good technical communication'],
          weaknesses: ['Could better explain business impact'],
          suggestions: ['Practice explaining ML results to non-technical stakeholders']
        },
        experience: {
          score: 3.5,
          strengths: ['Relevant academic background'],
          weaknesses: ['Limited industry experience'],
          suggestions: ['Seek internships or entry-level positions', 'Build portfolio with real projects']
        },
        generalFeedback: 'You have strong technical foundations but need more practical experience with production ML systems. Focus on building end-to-end ML projects.',
        nextSteps: [
          'Build a complete ML pipeline from data to deployment',
          'Learn about MLOps and model monitoring',
          'Practice explaining ML results to business stakeholders',
          'Contribute to open source ML projects'
        ]
      }
    }
  ]

  const getScoreColor = (score) => {
    if (score >= 4.0) return 'text-green-600'
    if (score >= 3.0) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreLabel = (score) => {
    if (score >= 4.5) return 'Excellent'
    if (score >= 4.0) return 'Good'
    if (score >= 3.0) return 'Average'
    if (score >= 2.0) return 'Below Average'
    return 'Poor'
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section id="rejection-feedback" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Application Feedback
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Understand why your application wasn't selected and get actionable feedback to improve your chances next time.
          </p>
        </div>

        {/* Feedback Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <XCircle className="w-6 h-6 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Applications Reviewed</h3>
            <p className="text-2xl font-bold text-red-600">{rejectedApplications.length}</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <TrendingUp className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Improvement Areas</h3>
            <p className="text-2xl font-bold text-blue-600">12</p>
          </div>
          <div className="card p-6 text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Next Applications</h3>
            <p className="text-2xl font-bold text-green-600">5</p>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {rejectedApplications.map((application) => (
            <div key={application.id} className="card p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {application.job.title}
                  </h3>
                  <p className="text-gray-600 mb-2">{application.job.company}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>Applied: {formatDate(application.job.appliedDate)}</span>
                    <span>Feedback: {formatDate(application.job.rejectedDate)}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setSelectedApplication(application)
                    setShowFeedback(true)
                  }}
                  className="btn-primary"
                >
                  View Detailed Feedback
                </button>
              </div>

              {/* Quick Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Technical Skills</h4>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${getScoreColor(application.feedback.technical.score)}`}>
                      {application.feedback.technical.score}/5
                    </span>
                    <span className="text-sm text-gray-600">
                      {getScoreLabel(application.feedback.technical.score)}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Communication</h4>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${getScoreColor(application.feedback.communication.score)}`}>
                      {application.feedback.communication.score}/5
                    </span>
                    <span className="text-sm text-gray-600">
                      {getScoreLabel(application.feedback.communication.score)}
                    </span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-900 mb-2">Experience</h4>
                  <div className="flex items-center gap-2">
                    <span className={`text-lg font-bold ${getScoreColor(application.feedback.experience.score)}`}>
                      {application.feedback.experience.score}/5
                    </span>
                    <span className="text-sm text-gray-600">
                      {getScoreLabel(application.feedback.experience.score)}
                    </span>
                  </div>
                </div>
              </div>

              {/* General Feedback Preview */}
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-gray-900 mb-2">Summary</h4>
                <p className="text-gray-700 text-sm">
                  {application.feedback.generalFeedback}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed Feedback Modal */}
        {showFeedback && selectedApplication && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                      Detailed Feedback
                    </h2>
                    <p className="text-gray-600">
                      {selectedApplication.job.title} at {selectedApplication.job.company}
                    </p>
                  </div>
                  <button
                    onClick={() => setShowFeedback(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-8">
                  {/* Overall Assessment */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Overall Assessment</h3>
                    <div className="p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-700">{selectedApplication.feedback.generalFeedback}</p>
                    </div>
                  </div>

                  {/* Detailed Scores */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Detailed Evaluation</h3>
                    <div className="space-y-6">
                      {[
                        { key: 'technical', label: 'Technical Skills', icon: Target },
                        { key: 'communication', label: 'Communication', icon: MessageCircle },
                        { key: 'experience', label: 'Experience', icon: TrendingUp }
                      ].map((category) => {
                        const Icon = category.icon
                        const data = selectedApplication.feedback[category.key]
                        return (
                          <div key={category.key} className="border border-gray-200 rounded-lg p-6">
                            <div className="flex items-center gap-3 mb-4">
                              <Icon className="w-5 h-5 text-blue-600" />
                              <h4 className="text-lg font-medium text-gray-900">{category.label}</h4>
                              <div className="ml-auto flex items-center gap-2">
                                <span className={`text-xl font-bold ${getScoreColor(data.score)}`}>
                                  {data.score}/5
                                </span>
                                <span className="text-sm text-gray-600">
                                  {getScoreLabel(data.score)}
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div>
                                <h5 className="font-medium text-green-700 mb-2 flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4" />
                                  Strengths
                                </h5>
                                <ul className="space-y-1">
                                  {data.strengths.map((strength, index) => (
                                    <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 flex-shrink-0"></span>
                                      {strength}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <h5 className="font-medium text-red-700 mb-2 flex items-center gap-2">
                                  <AlertCircle className="w-4 h-4" />
                                  Areas for Improvement
                                </h5>
                                <ul className="space-y-1">
                                  {data.weaknesses.map((weakness, index) => (
                                    <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full mt-2 flex-shrink-0"></span>
                                      {weakness}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-200">
                              <h5 className="font-medium text-blue-700 mb-2 flex items-center gap-2">
                                <Lightbulb className="w-4 h-4" />
                                Suggestions for Improvement
                              </h5>
                              <ul className="space-y-1">
                                {data.suggestions.map((suggestion, index) => (
                                  <li key={index} className="text-sm text-gray-600 flex items-start gap-2">
                                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0"></span>
                                    {suggestion}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  {/* Next Steps */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommended Next Steps</h3>
                    <div className="bg-green-50 p-6 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-3">Action Plan</h4>
                      <ul className="space-y-2">
                        {selectedApplication.feedback.nextSteps.map((step, index) => (
                          <li key={index} className="text-sm text-green-800 flex items-start gap-3">
                            <span className="w-6 h-6 bg-green-200 rounded-full flex items-center justify-center text-green-700 font-medium text-xs flex-shrink-0 mt-0.5">
                              {index + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-4 pt-4">
                    <button
                      onClick={() => setShowFeedback(false)}
                      className="btn-secondary flex-1"
                    >
                      Close
                    </button>
                    <button className="btn-primary flex-1">
                      Save Action Plan
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default RejectionFeedback 