export default function BigPicture() {
  return (
    <section className="bg-white py-16 md:py-24 border-b-4 border-cyan-400">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">See the Big Picture</h2>
            <p className="text-gray-600 mb-8">A CNN-powered surveillance system that automatically detects road damage and structural issues in dams and public infrastructure in real time.</p>

            <div className="space-y-6 mb-8">
              <div className="flex gap-4">
                <span className="text-green-700 font-bold text-xl">01</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Intelligent Surveillance</h3>
                  <p className="text-sm text-gray-600">Continuously monitors infrastructure using AI-powered visual data.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-green-700 font-bold text-xl">02</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Automated Damage Detection</h3>
                  <p className="text-sm text-gray-600">Detects cracks, potholes, and structural defects with CNN models.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-green-700 font-bold text-xl">03</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Real-Time Assessment</h3>
                  <p className="text-sm text-gray-600">Evaluates the health of infrastructure instantly for timely action.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <span className="text-green-700 font-bold text-xl">04</span>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-1">Proactive Safety & Maintenance</h3>
                  <p className="text-sm text-gray-600">Enables early repairs to prevent failures and improve safety.</p>
                </div>
              </div>
            </div>

            <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded text-sm font-medium transition">
              Discover More
            </button>
          </div>

          <div className="bg-yellow-100 rounded-2xl p-8 h-96 flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute w-32 h-32 bg-white rounded-lg shadow-lg transform rotate-3"></div>
              <div className="absolute w-32 h-32 bg-white rounded-lg shadow-lg transform -rotate-3 translate-y-8"></div>
              <div className="absolute w-32 h-32 bg-gray-200 rounded-lg shadow-lg"></div>
            </div>
          </div>
        </div>

        <div className="border-t-4 border-cyan-400 pt-12">
          <h3 className="text-3xl md:text-4xl font-serif font-bold text-center mb-2">Why Choose Sentrya Technology?</h3>
          <p className="text-gray-600 text-center mb-8">Detect structural defects during construction using computer vision before failures occur.</p>
          <div className="flex justify-center">
            <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-2 rounded text-sm font-medium transition">
              Discover More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

