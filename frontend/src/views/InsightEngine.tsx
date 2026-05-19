import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Trophy, Cpu, Zap, ChevronRight, Bot, Target, Play } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const modelPerformance = [
  { name: 'Random Forest', score: 0.84, time: '1.2s' },
  { name: 'Logistic Regression', score: 0.80, time: '0.4s' },
  { name: 'Decision Tree', score: 0.74, time: '0.8s' },
];

export const InsightEngine = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-7xl mx-auto relative h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center">
            <Sparkles className="w-8 h-8 text-purple-500 mr-3" />
            Insight Engine
          </h1>
          <p className="text-gray-400">AI-generated model recommendations and performance metrics.</p>
        </div>
        <button 
          onClick={() => setChatOpen(!chatOpen)}
          className={`px-4 py-2 rounded-lg text-sm flex items-center transition-all ${
            chatOpen ? 'bg-purple-600 text-white ai-glow' : 'bg-white/5 hover:bg-white/10 border border-white/10'
          }`}
        >
          <Bot className="w-4 h-4 mr-2" />
          {chatOpen ? 'Close Assistant' : 'Ask AI Assistant'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 relative">
        {/* Main Content Area */}
        <div className={`space-y-6 transition-all duration-300 ${chatOpen ? 'lg:col-span-2' : 'lg:col-span-3'}`}>
          
          {/* Winner Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-8 rounded-2xl border border-purple-500/40 relative overflow-hidden"
          >
            <div className="absolute right-0 top-0 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="flex items-start justify-between relative z-10">
              <div>
                <div className="inline-flex items-center space-x-2 bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-semibold mb-4">
                  <Trophy className="w-4 h-4" />
                  <span>Recommended Model</span>
                </div>
                <h2 className="text-4xl font-bold mb-2">Random Forest</h2>
                <p className="text-gray-400 max-w-xl">
                  Based on the dataset's non-linear characteristics and categorical features, 
                  Random Forest achieved the highest accuracy without significant overfitting.
                </p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-br from-purple-400 to-blue-400">
                  84.0%
                </div>
                <div className="text-sm text-gray-500 mt-1 uppercase tracking-wider font-semibold">Accuracy Score</div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-8 relative z-10">
              <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <div className="text-gray-400 text-xs uppercase mb-1">Problem Type</div>
                <div className="font-semibold flex items-center text-blue-300">
                  <Target className="w-4 h-4 mr-2" />
                  Classification
                </div>
              </div>
              <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <div className="text-gray-400 text-xs uppercase mb-1">Training Time</div>
                <div className="font-semibold flex items-center text-green-300">
                  <Zap className="w-4 h-4 mr-2" />
                  1.2s
                </div>
              </div>
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl font-semibold flex items-center justify-center transition-all ai-glow group">
                Deploy Model
                <ChevronRight className="w-5 h-5 ml-1 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>

          {/* Performance Comparison */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-6 rounded-2xl"
          >
            <h3 className="text-lg font-semibold mb-6 flex items-center">
              <Cpu className="w-5 h-5 mr-2 text-blue-400" />
              Model Performance Comparison
            </h3>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={modelPerformance} layout="vertical" margin={{ top: 0, right: 30, left: 40, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
                  <XAxis type="number" domain={[0, 1]} stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="name" stroke="#e5e7eb" fontSize={12} tickLine={false} axisLine={false} width={120} />
                  <Tooltip 
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                    contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                    formatter={(value: number) => [`${(value * 100).toFixed(1)}%`, 'Accuracy']}
                  />
                  <Bar dataKey="score" radius={[0, 4, 4, 0]} barSize={32}>
                    {modelPerformance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? '#8b5cf6' : '#3b82f6'} fillOpacity={index === 0 ? 1 : 0.6} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* AI Chatbot Assistant Sidebar */}
        <AnimatePresence>
          {chatOpen && (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              className="lg:col-span-1 glass-panel rounded-2xl flex flex-col h-[calc(100vh-12rem)] sticky top-24"
            >
              <div className="p-4 border-b border-white/10 flex items-center space-x-3 bg-white/5 rounded-t-2xl">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center p-[2px]">
                  <div className="bg-black/50 w-full h-full rounded-full flex items-center justify-center">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-sm text-white">Adaptive AI Assistant</h3>
                  <p className="text-xs text-green-400 flex items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 mr-1 animate-pulse"></span>
                    Online
                  </p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                <div className="flex justify-start">
                  <div className="bg-white/10 border border-white/10 rounded-2xl rounded-tl-sm p-3 max-w-[85%] text-sm">
                    Hello! I've analyzed your dataset. Random Forest performed best because it handles the complex interactions between <code>Age</code> and <code>Fare</code> well. Would you like me to explain feature importance?
                  </div>
                </div>
                
                <div className="flex justify-end">
                  <div className="bg-purple-600 text-white rounded-2xl rounded-tr-sm p-3 max-w-[85%] text-sm shadow-lg shadow-purple-900/20">
                    Yes, which features were most important?
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="bg-white/10 border border-white/10 rounded-2xl rounded-tl-sm p-3 max-w-[85%] text-sm">
                    Based on the Gini impurity reduction in the Random Forest model, the top 3 features are:
                    <ul className="list-disc pl-5 mt-2 space-y-1 text-purple-200">
                      <li>Sex (34% importance)</li>
                      <li>Fare (26% importance)</li>
                      <li>Age (18% importance)</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-white/10">
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ask about your models..." 
                    className="w-full bg-black/40 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-purple-500 transition-colors"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-purple-500 hover:bg-purple-400 text-white w-8 h-8 rounded-full flex items-center justify-center transition-colors">
                    <Play className="w-4 h-4 ml-0.5" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
