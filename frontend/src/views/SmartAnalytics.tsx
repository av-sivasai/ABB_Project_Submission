import React from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Download, Filter, RefreshCw, BarChart2, PieChart as PieChartIcon } from 'lucide-react';

const missingData = [
  { name: 'Age', count: 177 },
  { name: 'Cabin', count: 687 },
  { name: 'Embarked', count: 2 },
  { name: 'Fare', count: 0 },
  { name: 'Sex', count: 0 },
];

export const SmartAnalytics = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-500 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-2">Smart Analytics</h1>
          <p className="text-gray-400">Deep dive into your dataset's structural integrity and correlations.</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-sm flex items-center transition-colors">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </button>
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-sm flex items-center transition-colors">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </button>
          <button className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-lg text-sm flex items-center transition-colors ai-glow">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Missing Values Analysis */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 rounded-2xl"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold flex items-center">
              <BarChart2 className="w-5 h-5 mr-2 text-purple-400" />
              Missing Values Analysis
            </h3>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={missingData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {missingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.count > 100 ? '#ef4444' : entry.count > 0 ? '#f59e0b' : '#8b5cf6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-sm text-gray-400 mt-4 text-center">
            Features with high missing values will be automatically imputed using Adaptive AI's median/mode strategy.
          </p>
        </motion.div>

        {/* Mock Feature Importance / Correlation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 rounded-2xl"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold flex items-center">
              <PieChartIcon className="w-5 h-5 mr-2 text-blue-400" />
              Feature Correlation Heatmap
            </h3>
          </div>
          <div className="h-[300px] flex items-center justify-center bg-black/20 rounded-xl border border-white/5">
            {/* Using a visually interesting placeholder for a heatmap */}
            <div className="grid grid-cols-5 gap-1 p-2 w-full max-w-sm">
              {Array.from({ length: 25 }).map((_, i) => {
                const intensity = Math.random();
                return (
                  <div 
                    key={i} 
                    className="aspect-square rounded-sm transition-all hover:scale-110 cursor-pointer"
                    style={{ 
                      backgroundColor: intensity > 0.7 ? `rgba(139, 92, 246, ${intensity})` : 
                                       intensity < 0.3 ? `rgba(59, 130, 246, ${1 - intensity})` : 
                                       `rgba(255, 255, 255, 0.1)`
                    }}
                    title={`Correlation: ${(intensity * 2 - 1).toFixed(2)}`}
                  />
                );
              })}
            </div>
          </div>
          <p className="text-sm text-gray-400 mt-4 text-center">
            Interactive correlation matrix. Dark purple indicates strong positive correlation.
          </p>
        </motion.div>
      </div>

      {/* Dataset Summary Table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-panel p-6 rounded-2xl overflow-x-auto"
      >
        <h3 className="text-lg font-semibold mb-6">Dataset Schema Summary</h3>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-gray-400">
              <th className="pb-3 font-medium px-4">Feature Name</th>
              <th className="pb-3 font-medium px-4">Data Type</th>
              <th className="pb-3 font-medium px-4">Unique Values</th>
              <th className="pb-3 font-medium px-4">Missing %</th>
              <th className="pb-3 font-medium px-4">AI Recommendation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {[
              { name: 'Age', type: 'float64', unique: 88, missing: '19.8%', rec: 'Impute Median' },
              { name: 'Cabin', type: 'object', unique: 147, missing: '77.1%', rec: 'Drop Feature' },
              { name: 'Fare', type: 'float64', unique: 248, missing: '0%', rec: 'Scale (Standard)' },
              { name: 'Sex', type: 'object', unique: 2, missing: '0%', rec: 'Label Encode' },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors">
                <td className="py-3 px-4 font-medium text-white">{row.name}</td>
                <td className="py-3 px-4 text-purple-300"><code>{row.type}</code></td>
                <td className="py-3 px-4">{row.unique}</td>
                <td className="py-3 px-4">
                  <span className={`px-2 py-1 rounded-md text-xs ${
                    parseFloat(row.missing) > 50 ? 'bg-red-500/20 text-red-400' :
                    parseFloat(row.missing) > 0 ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-green-500/20 text-green-400'
                  }`}>
                    {row.missing}
                  </span>
                </td>
                <td className="py-3 px-4 text-gray-300">{row.rec}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </div>
  );
};
