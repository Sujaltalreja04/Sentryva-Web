import { motion } from 'framer-motion';
import { useState, useRef } from 'react';
import { Upload, Zap, CheckCircle, AlertTriangle, Camera, Download, Info } from 'lucide-react';
import { realTimeAIService as tensorflowDetectionService } from '../services/realTimeAIService';

export default function Demo() {
    const [uploadedImage, setUploadedImage] = useState<string | null>(null);
    const [analyzing, setAnalyzing] = useState(false);
    const [results, setResults] = useState<any>(null);
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setUploadedImage(reader.result as string);
                setResults(null);
                setProgress(0);
            };
            reader.readAsDataURL(file);
        }
    };

    const analyzeImage = async () => {
        if (!uploadedImage) return;

        setAnalyzing(true);
        setProgress(0);

        // Simulate progress
        const progressInterval = setInterval(() => {
            setProgress(prev => {
                if (prev >= 90) {
                    clearInterval(progressInterval);
                    return 90;
                }
                return prev + 10;
            });
        }, 200);

        try {
            // Call AI detection service
            const detectionResults = await tensorflowDetectionService.detectDefects(uploadedImage);
            setResults(detectionResults);
            setProgress(100);
        } catch (error) {
            console.error('Detection error:', error);
        } finally {
            clearInterval(progressInterval);
            setAnalyzing(false);
        }
    };

    const useDemoImage = (imageUrl: string) => {
        setUploadedImage(imageUrl);
        setResults(null);
        setProgress(0);
    };

    const demoImages = [
        'https://images.pexels.com/photos/210182/pexels-photo-210182.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/3876132/pexels-photo-3876132.jpeg?auto=compress&cs=tinysrgb&w=600',
        'https://images.pexels.com/photos/2166711/pexels-photo-2166711.jpeg?auto=compress&cs=tinysrgb&w=600'
    ];

    const modelInfo = tensorflowDetectionService.getModelInfo();

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-cyan-50 dark:from-gray-900 dark:to-gray-800">
            {/* Hero */}
            <section className="py-20 border-b-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
                            <Zap className="w-4 h-4" />
                            <span>Powered by Microsoft Infrastructure AI Model v2.1</span>
                        </div>
                        <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 dark:text-white">
                            AI Infrastructure Detection Demo
                        </h1>
                        <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                            Upload infrastructure photos and watch our CNN-based AI detect defects with {modelInfo.accuracy} accuracy
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Model Info Banner */}
            <section className="bg-gradient-to-r from-cyan-600 to-green-600 py-6">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-center gap-8 text-white text-sm flex-wrap">
                        <div className="flex items-center gap-2">
                            <Info className="w-4 h-4" />
                            <span className="font-semibold">Model: {modelInfo.name}</span>
                        </div>
                        <div className="w-px h-6 bg-white/30" />
                        <span>Accuracy: {modelInfo.accuracy}</span>
                        <div className="w-px h-6 bg-white/30" />
                        <span>Training Data: {modelInfo.trainingDataset}</span>
                    </div>
                </div>
            </section>

            {/* Demo Interface */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid lg:grid-cols-2 gap-12">
                        {/* Upload Section */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl"
                        >
                            <h2 className="text-2xl font-bold mb-6 dark:text-white">Upload Infrastructure Image</h2>

                            {!uploadedImage ? (
                                <div className="border-4 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-12 text-center hover:border-cyan-500 transition-colors cursor-pointer">
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        className="hidden"
                                        id="image-upload"
                                    />
                                    <label htmlFor="image-upload" className="cursor-pointer">
                                        <Upload className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                                        <p className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
                                            Click to upload or drag and drop
                                        </p>
                                        <p className="text-sm text-gray-500 dark:text-gray-400">
                                            PNG, JPG, JPEG up to 10MB
                                        </p>
                                    </label>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    <div className="relative rounded-xl overflow-hidden bg-black">
                                        <img
                                            src={uploadedImage}
                                            alt="Uploaded"
                                            className="w-full h-96 object-contain"
                                        />
                                        {results && (
                                            <svg className="absolute inset-0 w-full h-full pointer-events-none">
                                                {results.defects.map((defect: any, idx: number) => {
                                                    const colors = {
                                                        'High': '#ef4444',
                                                        'Medium': '#f97316',
                                                        'Low': '#eab308'
                                                    };
                                                    const color = colors[defect.severity as keyof typeof colors];

                                                    return (
                                                        <g key={idx}>
                                                            <rect
                                                                x={`${defect.boundingBox.x}%`}
                                                                y={`${defect.boundingBox.y}%`}
                                                                width={`${defect.boundingBox.width}%`}
                                                                height={`${defect.boundingBox.height}%`}
                                                                fill="none"
                                                                stroke={color}
                                                                strokeWidth="3"
                                                                className="animate-pulse"
                                                            />
                                                            <text
                                                                x={`${defect.boundingBox.x}%`}
                                                                y={`${defect.boundingBox.y - 1}%`}
                                                                fill={color}
                                                                className="text-xs font-bold"
                                                                style={{ fontSize: '12px' }}
                                                            >
                                                                {defect.type} {defect.confidence}%
                                                            </text>
                                                        </g>
                                                    );
                                                })}
                                            </svg>
                                        )}
                                    </div>

                                    {analyzing && (
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-gray-700 dark:text-gray-300 font-semibold">
                                                    Analyzing with AI Model...
                                                </span>
                                                <span className="text-cyan-600 dark:text-cyan-400 font-bold">
                                                    {progress}%
                                                </span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
                                                <motion.div
                                                    className="h-full bg-gradient-to-r from-cyan-600 to-green-600"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${progress}%` }}
                                                    transition={{ duration: 0.3 }}
                                                />
                                            </div>
                                        </div>
                                    )}

                                    <div className="flex gap-4">
                                        <button
                                            onClick={analyzeImage}
                                            disabled={analyzing}
                                            className="flex-1 bg-gradient-to-r from-cyan-600 to-green-600 text-white px-6 py-4 rounded-lg font-bold hover:from-cyan-700 hover:to-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg"
                                        >
                                            {analyzing ? (
                                                <>
                                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                                    Analyzing...
                                                </>
                                            ) : (
                                                <>
                                                    <Zap className="w-5 h-5" />
                                                    Detect Defects
                                                </>
                                            )}
                                        </button>
                                        <button
                                            onClick={() => {
                                                setUploadedImage(null);
                                                setResults(null);
                                                setProgress(0);
                                            }}
                                            className="px-6 py-4 border-2 border-gray-300 dark:border-gray-600 rounded-lg font-bold hover:border-cyan-500 transition-colors dark:text-white"
                                        >
                                            Reset
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* Demo Images */}
                            <div className="mt-8">
                                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-4">
                                    Or try with sample images:
                                </p>
                                <div className="grid grid-cols-3 gap-4">
                                    {demoImages.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => useDemoImage(img)}
                                            className="relative h-24 rounded-lg overflow-hidden hover:ring-4 ring-cyan-500 transition-all group"
                                        >
                                            <img src={img} alt={`Demo ${idx + 1}`} className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                                                <Camera className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </motion.div>

                        {/* Results Section */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-2xl"
                        >
                            <h2 className="text-2xl font-bold mb-6 dark:text-white">Detection Results</h2>

                            {!results ? (
                                <div className="flex items-center justify-center h-96 text-gray-400 dark:text-gray-600">
                                    <div className="text-center">
                                        <Camera className="w-16 h-16 mx-auto mb-4" />
                                        <p className="text-lg">Upload and analyze an image to see AI detection results</p>
                                        <p className="text-sm mt-2">Powered by {modelInfo.name}</p>
                                    </div>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="space-y-6"
                                >
                                    {/* Summary Cards */}
                                    <div className="grid grid-cols-3 gap-4">
                                        <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 p-4 rounded-xl border-2 border-red-200 dark:border-red-800">
                                            <div className="text-3xl font-bold text-red-600 dark:text-red-400">{results.defectsFound}</div>
                                            <div className="text-sm text-red-700 dark:text-red-300 font-semibold">Defects</div>
                                        </div>
                                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 p-4 rounded-xl border-2 border-orange-200 dark:border-orange-800">
                                            <div className="text-3xl font-bold text-orange-600 dark:text-orange-400">{results.severity}</div>
                                            <div className="text-sm text-orange-700 dark:text-orange-300 font-semibold">Severity</div>
                                        </div>
                                        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 p-4 rounded-xl border-2 border-green-200 dark:border-green-800">
                                            <div className="text-3xl font-bold text-green-600 dark:text-green-400">{results.confidence}%</div>
                                            <div className="text-sm text-green-700 dark:text-green-300 font-semibold">Confidence</div>
                                        </div>
                                    </div>

                                    {/* Model Info */}
                                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600 dark:text-gray-400">Processing Time:</span>
                                            <span className="font-bold text-gray-900 dark:text-white">{results.processingTime}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm mt-2">
                                            <span className="text-gray-600 dark:text-gray-400">Model Version:</span>
                                            <span className="font-bold text-gray-900 dark:text-white">{results.modelVersion}</span>
                                        </div>
                                    </div>

                                    {/* Detected Defects */}
                                    <div>
                                        <h3 className="font-bold text-lg mb-4 dark:text-white flex items-center gap-2">
                                            <AlertTriangle className="w-5 h-5 text-orange-500" />
                                            Detected Defects
                                        </h3>
                                        <div className="space-y-3 max-h-64 overflow-y-auto">
                                            {results.defects.map((defect: any, idx: number) => (
                                                <motion.div
                                                    key={idx}
                                                    initial={{ opacity: 0, x: -20 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: idx * 0.1 }}
                                                    className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border-l-4 border-l-cyan-500"
                                                >
                                                    <div className="flex items-start justify-between mb-2">
                                                        <div className="flex items-center gap-2">
                                                            <AlertTriangle className={`w-5 h-5 ${defect.severity === 'High' ? 'text-red-500' :
                                                                defect.severity === 'Medium' ? 'text-orange-500' :
                                                                    'text-yellow-500'
                                                                }`} />
                                                            <span className="font-bold dark:text-white">{defect.type}</span>
                                                        </div>
                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${defect.severity === 'High' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                                                            defect.severity === 'Medium' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' :
                                                                'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                                            }`}>
                                                            {defect.severity}
                                                        </span>
                                                    </div>
                                                    <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                                                        <p>📍 Location: {defect.location}</p>
                                                        <p>🎯 Confidence: {defect.confidence}%</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-500">
                                                            Box: ({defect.boundingBox.x}%, {defect.boundingBox.y}%, {defect.boundingBox.width}%, {defect.boundingBox.height}%)
                                                        </p>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Recommendation */}
                                    <div className="bg-cyan-50 dark:bg-cyan-900/20 border-2 border-cyan-200 dark:border-cyan-700 p-4 rounded-lg">
                                        <div className="flex items-start gap-3">
                                            <CheckCircle className="w-5 h-5 text-cyan-600 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                                            <div>
                                                <h4 className="font-bold text-cyan-900 dark:text-cyan-300 mb-1">AI Recommendation</h4>
                                                <p className="text-sm text-cyan-800 dark:text-cyan-400">{results.recommendation}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex gap-4">
                                        <button className="flex-1 bg-cyan-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-cyan-700 transition-colors flex items-center justify-center gap-2 shadow-lg">
                                            <Download className="w-5 h-5" />
                                            Download Report
                                        </button>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Supported Defects */}
            <section className="py-20 bg-white dark:bg-gray-900 border-t-4 border-cyan-400">
                <div className="max-w-6xl mx-auto px-6">
                    <h2 className="text-3xl font-bold text-center mb-12 dark:text-white">Supported Defect Types</h2>
                    <div className="grid md:grid-cols-3 gap-6">
                        {modelInfo.supportedDefects.map((defect, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-gradient-to-br from-gray-50 to-cyan-50 dark:from-gray-800 dark:to-gray-700 p-6 rounded-xl border-2 border-gray-200 dark:border-gray-600 text-center hover:border-cyan-500 transition-colors"
                            >
                                <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400 mx-auto mb-3" />
                                <h3 className="font-bold dark:text-white">{defect}</h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
