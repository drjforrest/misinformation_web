import Link from 'next/link'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Health Misinformation Research Platform
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Academic research platform studying health misinformation patterns in online communities, 
              with focus on equity-deserving immigrant populations.
            </p>
          </div>

          {/* Key Points */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-2xl mb-4">🔬</div>
              <h3 className="text-lg font-semibold mb-2">Research Focus</h3>
              <p className="text-gray-600">
                Analyzing sexual health misinformation spread through social networks, 
                particularly affecting immigrant communities.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-2xl mb-4">🌐</div>
              <h3 className="text-lg font-semibold mb-2">Network Analysis</h3>
              <p className="text-gray-600">
                Understanding how misinformation propagates across online communities 
                and identifying intervention opportunities.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-md">
              <div className="text-2xl mb-4">🏥</div>
              <h3 className="text-lg font-semibold mb-2">Public Health Impact</h3>
              <p className="text-gray-600">
                Developing evidence-based strategies for targeted health messaging 
                and early misinformation detection.
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="text-center bg-white rounded-lg p-8 shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Learn More About This Research</h2>
            <p className="text-gray-600 mb-6">
              This platform is part of ongoing academic research into health equity and digital health literacy.
            </p>
            <Link 
              href="/about"
              className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Research Details
            </Link>
          </div>

          {/* Footer */}
          <div className="text-center mt-16 text-gray-500">
            <p>Research conducted under institutional ethics approval</p>
            <p className="mt-2">Principal Investigator: Dr. J. Forrest</p>
          </div>

        </div>
      </div>
    </div>
  )
}