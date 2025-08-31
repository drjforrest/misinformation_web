import Link from 'next/link'

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          
          {/* Back Navigation */}
          <div className="mb-8">
            <Link href="/" className="text-blue-600 hover:text-blue-800">
              ← Back to Home
            </Link>
          </div>

          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              About This Research Platform
            </h1>
            <p className="text-lg text-gray-600">
              Understanding and combating health misinformation in vulnerable communities
            </p>
          </div>

          {/* Research Overview */}
          <div className="bg-white rounded-lg p-8 shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-4">Research Overview</h2>
            <div className="prose prose-lg text-gray-700">
              <p className="mb-4">
                This academic research platform is designed to detect, analyze, and respond to health misinformation 
                within immigrant communities on Reddit. Our focus is on sexual health misinformation affecting 
                equity-deserving populations, particularly gay men's health topics.
              </p>
              <p className="mb-4">
                The platform combines social network analysis with human-validated machine learning to create 
                an early warning system for public health agencies and enable targeted intervention strategies.
              </p>
            </div>
          </div>

          {/* Research Methodology */}
          <div className="bg-white rounded-lg p-8 shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-4">Methodology</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Data Collection</h3>
                <p className="text-gray-700">
                  We collect public Reddit posts and comments from LGBTQ+ health communities, Canadian city subreddits, 
                  and newcomer communities. Our system focuses on content containing sexual health keywords such as 
                  HIV, PrEP, ARVs, STIs, and related terms.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800">Target Communities</h3>
                <p className="text-gray-700">
                  We specifically study equity-deserving immigrant populations where language barriers may 
                  create vulnerabilities to misinformation. Our analysis includes content in English, Tagalog, 
                  Mandarin/Cantonese, Punjabi, and Spanish.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-800">Network Analysis</h3>
                <p className="text-gray-700">
                  Using advanced network analysis techniques, we map how misinformation spreads through online 
                  communities, identify influential users, and understand information flow patterns to optimize 
                  public health interventions.
                </p>
              </div>
            </div>
          </div>

          {/* Ethics & Privacy */}
          <div className="bg-white rounded-lg p-8 shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-4">Ethics & Privacy</h2>
            <div className="space-y-3">
              <div className="flex items-start">
                <div className="text-green-600 mr-3 mt-1">✓</div>
                <p className="text-gray-700">All data collection focuses exclusively on public Reddit content</p>
              </div>
              <div className="flex items-start">
                <div className="text-green-600 mr-3 mt-1">✓</div>
                <p className="text-gray-700">Complete anonymization of all user identifiers and personal information</p>
              </div>
              <div className="flex items-start">
                <div className="text-green-600 mr-3 mt-1">✓</div>
                <p className="text-gray-700">Strict compliance with Reddit Terms of Service and API usage guidelines</p>
              </div>
              <div className="flex items-start">
                <div className="text-green-600 mr-3 mt-1">✓</div>
                <p className="text-gray-700">Research conducted under institutional Research Ethics Board approval</p>
              </div>
              <div className="flex items-start">
                <div className="text-green-600 mr-3 mt-1">✓</div>
                <p className="text-gray-700">Data used exclusively for academic research and public health benefit</p>
              </div>
            </div>
          </div>

          {/* Research Team */}
          <div className="bg-white rounded-lg p-8 shadow-md mb-8">
            <h2 className="text-2xl font-semibold mb-4">Research Team</h2>
            <div className="text-gray-700">
              <p className="mb-3">
                <strong>Principal Investigator:</strong> Dr. J. Forrest
              </p>
              <p className="mb-3">
                <strong>Research Focus:</strong> Global health researcher and implementation scientist specializing 
                in health systems strengthening, technology equity, and community-centered methodologies in 
                resource-limited settings.
              </p>
              <p>
                <strong>Experience:</strong> 15+ years leading multi-country research initiatives with expertise 
                in adaptive platform clinical trial design, digital health sovereignty frameworks, and 
                sustainable technology implementation.
              </p>
            </div>
          </div>

          {/* Expected Impact */}
          <div className="bg-blue-50 rounded-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-blue-900">Expected Impact</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold text-blue-800 mb-2">Immediate Outcomes</h3>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li>• Quantify misinformation prevalence in target communities</li>
                  <li>• Demonstrate technical feasibility of multilingual detection</li>
                  <li>• Establish baseline network analysis metrics</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-blue-800 mb-2">Long-term Goals</h3>
                <ul className="text-blue-700 space-y-1 text-sm">
                  <li>• Operational early warning system for health agencies</li>
                  <li>• Evidence-based targeted messaging framework</li>
                  <li>• Reduced health disparities through better information access</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="bg-white rounded-lg p-8 shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Contact & Collaboration</h2>
            <p className="text-gray-700 mb-4">
              This research is conducted in the public interest to improve health equity and combat misinformation. 
              For questions about methodology, collaboration opportunities, or data sharing agreements, please contact 
              the research team.
            </p>
            <p className="text-sm text-gray-500">
              Platform designed for academic research purposes. Results will be published in peer-reviewed 
              journals and presented at relevant academic conferences.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}