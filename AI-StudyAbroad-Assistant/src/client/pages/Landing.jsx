// src/client/pages/Landing.jsx
import React from 'react'

const Landing = ({onGetStarted}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700">
      {/* Navigation */}
      <nav className="px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
            <span className="text-blue-600 font-bold text-lg">AI</span>
          </div>
          <span className="text-white text-xl font-bold">StudyAbroad</span>
        </div>
        <button
          onClick={onGetStarted}
          className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-blue-50 transition-colors duration-200"
        >
          Get Started
        </button>
      </nav>

      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Your AI-Powered
            <span className="block bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
              Study Abroad Assistant
            </span>
          </h1>
          <p className="text-xl text-blue-100 mb-12 max-w-2xl mx-auto leading-relaxed">
            Get instant, accurate answers about studying in USA, UK, Canada, and
            Australia. Powered by official documents and smart AI technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onGetStarted}
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Start Your Journey 🚀
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200">
              Watch Demo
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-6 py-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              icon: '🤖',
              title: 'AI-Powered Answers',
              description:
                'Get precise information from official study abroad documents',
            },
            {
              icon: '🌍',
              title: '4 Countries Covered',
              description:
                'USA, UK, Canada, Australia - all major study destinations',
            },
            {
              icon: '📚',
              title: 'Document-Based',
              description: 'Answers sourced only from verified PDF documents',
            },
            {
              icon: '💬',
              title: 'Smart Chat',
              description:
                'Natural conversations about visas, costs, and universities',
            },
            {
              icon: '📱',
              title: 'Always Available',
              description: '24/7 access to study abroad information',
            },
            {
              icon: '🔒',
              title: 'Secure & Private',
              description: 'Your data and conversations are protected',
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-6 text-white border border-white border-opacity-20 hover:bg-opacity-20 transition-all duration-300"
            >
              <div className="text-3xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-blue-100 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-white border-opacity-20 mt-20">
        <div className="container mx-auto px-6 py-8 text-center">
          <p className="text-blue-200">
            Built with ❤️ for students worldwide • AI Study Abroad Assistant
          </p>
        </div>
      </div>
    </div>
  )
}

export default Landing
