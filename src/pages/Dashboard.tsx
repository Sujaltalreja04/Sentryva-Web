import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, AlertTriangle, CheckCircle, MapPin, Calendar, Bell, Settings } from 'lucide-react';

export default function Dashboard() {
    const stats = [
        { label: 'Total Infrastructure', value: '247 km', change: '+12%', icon: <MapPin className="w-6 h-6" />, color: 'cyan' },
        { label: 'Active Alerts', value: '23', change: '-8%', icon: <Bell className="w-6 h-6" />, color: 'orange' },
        { label: 'Defects Detected', value: '156', change: '+15%', icon: <AlertTriangle className="w-6 h-6" />, color: 'red' },
        { label: 'Inspections Today', value: '42', change: '+5%', icon: <CheckCircle className="w-6 h-6" />, color: 'green' }
    ];

    const recentAlerts = [
        { id: 1, type: 'Critical', location: 'Highway 101, Mile 23', issue: 'Large pothole detected', time: '2 hours ago', severity: 'high' },
        { id: 2, type: 'Warning', location: 'Bridge A-45', issue: 'Surface crack expanding', time: '5 hours ago', severity: 'medium' },
        { id: 3, type: 'Info', location: 'Main Street', issue: 'Minor edge deterioration', time: '1 day ago', severity: 'low' },
        { id: 4, type: 'Critical', location: 'Airport Runway 2', issue: 'Concrete spalling', time: '2 days ago', severity: 'high' }
    ];

    const inspectionSchedule = [
        { date: 'Today', location: 'Downtown District', status: 'In Progress', progress: 65 },
        { date: 'Tomorrow', location: 'Industrial Zone', status: 'Scheduled', progress: 0 },
        { date: 'Jan 7', location: 'Residential Area', status: 'Scheduled', progress: 0 },
        { date: 'Jan 8', location: 'Highway Network', status: 'Scheduled', progress: 0 }
    ];

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
            {/* Header */}
            <div className="bg-white dark:bg-gray-800 border-b-4 border-cyan-400 sticky top-20 z-40">
                <div className="max-w-7xl mx-auto px-6 py-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold dark:text-white">Infrastructure Dashboard</h1>
                            <p className="text-gray-600 dark:text-gray-400 mt-1">Real-time monitoring and analytics</p>
                        </div>
                        <div className="flex items-center gap-4">
                            <button className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                <Bell className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                            </button>
                            <button className="p-3 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                                <Settings className="w-5 h-5 text-gray-700 dark:text-gray-300" />
                            </button>
                            <div className="w-10 h-10 bg-gradient-to-r from-cyan-600 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                                JD
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-8">
                {/* Stats Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
                        >
                            <div className="flex items-start justify-between mb-4">
                                <div className={`p-3 bg-${stat.color}-100 dark:bg-${stat.color}-900/30 rounded-lg text-${stat.color}-600 dark:text-${stat.color}-400`}>
                                    {stat.icon}
                                </div>
                                <span className={`text-sm font-semibold ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                                    }`}>
                                    {stat.change}
                                </span>
                            </div>
                            <div className="text-3xl font-bold dark:text-white mb-1">{stat.value}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Chart Area */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Defect Trends */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-bold dark:text-white">Defect Detection Trends</h2>
                                <div className="flex gap-2">
                                    <button className="px-4 py-2 bg-cyan-600 text-white rounded-lg text-sm font-semibold">Week</button>
                                    <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-semibold">Month</button>
                                    <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-semibold">Year</button>
                                </div>
                            </div>

                            {/* Simulated Chart */}
                            <div className="h-64 flex items-end justify-between gap-2">
                                {[45, 62, 38, 75, 52, 68, 85].map((height, idx) => (
                                    <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                                        <div className="w-full bg-gradient-to-t from-cyan-600 to-green-500 rounded-t-lg hover:from-cyan-700 hover:to-green-600 transition-all cursor-pointer relative group" style={{ height: `${height}%` }}>
                                            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white px-2 py-1 rounded text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                                                {Math.floor(height * 2.5)}
                                            </div>
                                        </div>
                                        <span className="text-xs text-gray-600 dark:text-gray-400">
                                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][idx]}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Recent Alerts */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                        >
                            <h2 className="text-xl font-bold mb-6 dark:text-white">Recent Alerts</h2>
                            <div className="space-y-4">
                                {recentAlerts.map((alert) => (
                                    <div key={alert.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer">
                                        <div className={`p-2 rounded-lg ${alert.severity === 'high' ? 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400' :
                                                alert.severity === 'medium' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400' :
                                                    'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                                            }`}>
                                            <AlertTriangle className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-1">
                                                <h3 className="font-bold dark:text-white">{alert.issue}</h3>
                                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${alert.severity === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                                        alert.severity === 'medium' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                                                            'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                    }`}>
                                                    {alert.type}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{alert.location}</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-500">{alert.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        {/* Inspection Schedule */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6 }}
                            className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg"
                        >
                            <div className="flex items-center gap-2 mb-6">
                                <Calendar className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />
                                <h2 className="text-xl font-bold dark:text-white">Inspection Schedule</h2>
                            </div>
                            <div className="space-y-4">
                                {inspectionSchedule.map((item, idx) => (
                                    <div key={idx} className="border-l-4 border-cyan-500 pl-4 py-2">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-sm font-bold text-gray-900 dark:text-white">{item.date}</span>
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${item.status === 'In Progress'
                                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                    : 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                                                }`}>
                                                {item.status}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">{item.location}</p>
                                        {item.progress > 0 && (
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="bg-gradient-to-r from-cyan-600 to-green-600 h-2 rounded-full transition-all"
                                                    style={{ width: `${item.progress}%` }}
                                                />
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        {/* Quick Actions */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.7 }}
                            className="bg-gradient-to-br from-cyan-600 to-green-600 rounded-xl p-6 shadow-lg text-white"
                        >
                            <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                            <div className="space-y-3">
                                <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-3 rounded-lg font-semibold transition-all text-left flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5" />
                                    Generate Report
                                </button>
                                <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-3 rounded-lg font-semibold transition-all text-left flex items-center gap-2">
                                    <MapPin className="w-5 h-5" />
                                    View Map
                                </button>
                                <button className="w-full bg-white/20 hover:bg-white/30 backdrop-blur px-4 py-3 rounded-lg font-semibold transition-all text-left flex items-center gap-2">
                                    <TrendingUp className="w-5 h-5" />
                                    Analytics
                                </button>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}

