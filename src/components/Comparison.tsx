import { Check } from 'lucide-react';

export default function Comparison() {
  const features = [
    { name: 'Real-time defect detection during construction' },
    { name: 'BIM module detect stress, surface damage and material defects automatically' },
    { name: 'Continuous surveillance enables early stage quality control' },
    { name: 'Lightweight, low-cost system deployable on existing OTT infrastructure' },
    { name: 'Post-construction forensic inspections with 100% accuracy and AI edge analysis' },
    { name: 'Proactive alerts prevent failures before completion' },
    { name: 'Integration-grade software with high learning capabilities on new paths' },
    { name: 'Integration grade and fully OTT infrastructure' },
  ];

  const competitors = {
    'Barely Systems': [true, false, true, false, true, false, true, false],
    'DronesDeploy': [false, false, true, true, false, true, false, true],
  };

  return (
    <section className="bg-white py-16 md:py-24 border-b-4 border-cyan-400">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">Sentrya Technology</h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="text-left py-4 px-4 font-semibold text-gray-900">Sentrya Technology</th>
                <th className="text-center py-4 px-4 font-semibold text-gray-900">Barely Systems</th>
                <th className="text-center py-4 px-4 font-semibold text-gray-900">DronesDeploy</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, idx) => (
                <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50 transition">
                  <td className="py-4 px-4 text-sm text-gray-900 font-medium">{feature.name}</td>
                  <td className="py-4 px-4 text-center">
                    {competitors['Barely Systems'][idx] ? (
                      <Check size={20} className="mx-auto text-green-600" />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    {competitors['DronesDeploy'][idx] ? (
                      <Check size={20} className="mx-auto text-green-600" />
                    ) : (
                      <span className="text-gray-300">—</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

