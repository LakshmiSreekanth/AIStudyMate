import React, {useState} from 'react'

const Dashboard = ({onOpenChat}) => {
  const [selectedCountry, setSelectedCountry] = useState(null)

  const countries = [
    {
      id: 'usa',
      name: 'United States',
      flag: '🇺🇸',
      color: 'from-red-500 to-blue-600',
      stats: {universities: '4000+', students: '1.1M'},
    },
    {
      id: 'uk',
      name: 'United Kingdom',
      flag: '🇬🇧',
      color: 'from-blue-500 to-red-600',
      stats: {universities: '160+', students: '500K'},
    },
    {
      id: 'canada',
      name: 'Canada',
      flag: '🇨🇦',
      color: 'from-red-500 to-white',
      stats: {universities: '100+', students: '640K'},
    },
    {
      id: 'australia',
      name: 'Australia',
      flag: '🇦🇺',
      color: 'from-blue-500 to-red-500',
      stats: {universities: '43', students: '700K'},
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Study Destination
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Select a country to start chatting with our AI assistant about study
            opportunities, visa requirements, costs, and more.
          </p>
        </div>

        {/* Countries Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {countries.map(country => (
            <div
              key={country.id}
              className={`bg-gradient-to-br ${country.color} rounded-2xl p-6 text-white cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg`}
              onClick={() => setSelectedCountry(country.id)}
            >
              <div className="text-4xl mb-4">{country.flag}</div>
              <h3 className="text-xl font-bold mb-2">{country.name}</h3>
              <div className="text-white text-opacity-80 text-sm">
                {country.stats.universities} universities
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="text-2xl mb-4">📚</div>
            <h3 className="font-semibold text-gray-900 mb-2">
              Document Library
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Access official study guides and requirement documents
            </p>
            <button className="text-blue-600 font-semibold text-sm">
              View Documents →
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="text-2xl mb-4">💬</div>
            <h3 className="font-semibold text-gray-900 mb-2">Chat History</h3>
            <p className="text-gray-600 text-sm mb-4">
              Review your previous conversations and saved information
            </p>
            <button className="text-blue-600 font-semibold text-sm">
              View History →
            </button>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="text-2xl mb-4">🆕</div>
            <h3 className="font-semibold text-gray-900 mb-2">Start New Chat</h3>
            <p className="text-gray-600 text-sm mb-4">
              Begin a new conversation with our AI assistant
            </p>
            <button
              onClick={() => onOpenChat('chat')}
              className="text-blue-600 font-semibold text-sm"
            >
              Start Chatting →
            </button>
          </div>
        </div>

        {/* Selected Country Action */}
        {selectedCountry && (
          <div className="text-center">
            <button
              onClick={() => onOpenChat('chat')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              Start Chat about{' '}
              {countries.find(c => c.id === selectedCountry)?.name} 🚀
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
