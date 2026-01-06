import { useState } from 'react';

export default function Stats() {
  const [chartData] = useState({
    'Sentrya Technology': 85,
    existing: 35
  });

  return (
    <section className="bg-white py-16 md:py-24 border-b-4 border-cyan-400">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <div className="bg-yellow-100 rounded-2xl p-12 h-96 flex items-center justify-center mb-8">
              <div className="relative w-48 h-48">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="30"
                  />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="#ec4899"
                    strokeWidth="30"
                    strokeDasharray={`${26 * 2.827} ${74 * 2.827}`}
                    transform="rotate(-90 50 50)"
                  />
                  <text
                    x="50"
                    y="50"
                    textAnchor="middle"
                    dy="0.3em"
                    className="text-2xl font-bold"
                  >
                    26%
                  </text>
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-600 text-center">Market Share Services, Other Agencies</p>
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Detection Accuracy</h3>
              <p className="text-gray-600 text-sm mb-4">
                Sentrya Technology: 95% increase in rapid detection vs Traditional / Existing Systems 80% accuracy with human inputs, Sentrya Technology precision reduces missed defects during construction.
              </p>
              <p className="text-xs text-gray-500">Market Share Services, Other Agencies</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Time Taken to Detect Defects</h3>
              <p className="text-gray-600 text-sm mb-4">
                Sentrya Technology: 2-5 minutes (real-time detection) vs Existing Systems: 2-7 days (manual or periodic inspections). Sentrya Technology identifies defects days after they appear. Sentrya Technology identifies issues within seconds of manual observation.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Workforce Impact & Coverage</h3>
              <p className="text-gray-600 text-sm mb-4">
                Existing Projects: Require 200-400 workers per project for inspections. Sentrya Technology streamlines operations and reduces project duration reducing manual inspections, Sentrya Technology enhances safety and efficiency to large infrastructure projects.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Productivity Improvement (%)</h3>
              <p className="text-gray-600 text-sm">
                Sentrya Technology: 85% increase in productivity vs Existing Systems: 15% increase in productivity compared to traditional approaches.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gray-50 p-8 rounded-lg mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-end mb-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-4">Productivity Comparison</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700">Sentrya Technology</span>
                    <span className="text-sm font-bold text-gray-900">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-8">
                    <div className="bg-pink-400 h-8 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-700">Existing Systems</span>
                    <span className="text-sm font-bold text-gray-900">15%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-8">
                    <div className="bg-pink-300 h-8 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-600">
              By detecting sub-surface layering defects in real time, the system reduces the risk of structural failure related accidents by 45%.
            </p>
          </div>

          <p className="text-sm text-gray-600 border-t border-gray-300 pt-8">
            The automated system identifies hairline cracks as small as 0.5mm providing a level of detail that manual inspections miss 95% of the time.
          </p>
        </div>

        <div className="border-t-4 border-cyan-400 pt-12">
          <blockquote className="text-center mb-8">
            <p className="text-lg md:text-xl font-serif italic text-gray-900 mb-6">
              "Centrix turns construction sites into self-inspecting systems, using AI vision to catch structural defects the moment they appear. We don't wait for infrastructure to fail — we stop failure before it's built."
            </p>
            <p className="text-sm font-semibold text-gray-900">— TEAM Sentrya Technology</p>
            <p className="text-xs text-gray-600">Head of Data</p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

