import React from 'react';
import { motion } from 'framer-motion';
import { 
  Activity, Users, Database, Zap, 
  ArrowUpRight, ArrowDownRight, Clock
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar
} from 'recharts';

const data = [
  { name: 'Jan', processed: 4000, accuracy: 2400 },
  { name: 'Feb', processed: 3000, accuracy: 1398 },
  { name: 'Mar', processed: 2000, accuracy: 9800 },
  { name: 'Apr', processed: 2780, accuracy: 3908 },
  { name: 'May', processed: 1890, accuracy: 4800 },
  { name: 'Jun', processed: 2390, accuracy: 3800 },
  { name: 'Jul', processed: 3490, accuracy: 4300 },
];

export const AIWorkspace = () => {
  const stats = [
    { title: "Models Deployed", value: "24", change: "+12%", up: true, icon: Zap, color: "text-purple-400" },
    { title: "Data Processed", value: "1.2 TB", change: "+4%", up: true, icon: Database, color: "text-blue-400" },
    { title: "Active Workflows", value: "8", change: "-2%", up: false, icon: Activity, color: "text-cyan-400" },
    { title: "Compute Time Saved", value: "340h", change: "+18%", up: true, icon: Clock, color: "text-green-400" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">AI Workspace</h1>
          <p className="text-gray-400">Overview of your machine learning operations and resource utilization.</p>
        </div>
        <button className="bg-white/10 hover:bg-white/20 border border-white/20 px-4 py-2 rounded-lg font-medium transition-all flex items-center text-sm">
          <Activity className="w-4 h-4 mr-2" />
          System Health
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-6 rounded-2xl relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Icon className={`w-16 h-16 ${stat.color}`} />
              </div>
              <div className="flex justify-between items-start mb-4 relative z-10">
                <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${stat.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className={`flex items-center text-xs font-semibold ${stat.up ? 'text-green-400' : 'text-red-400'}`}>
                  {stat.up ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {stat.change}
                </div>
              </div>
              <div className="relative z-10">
                <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
                <p className="text-gray-400 text-sm">{stat.title}</p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
          <h3 className="text-lg font-semibold mb-6">Processing Volume & Accuracy</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorProcessed" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAccuracy" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(17, 24, 39, 0.9)', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="processed" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#colorProcessed)" />
                <Area type="monotone" dataKey="accuracy" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorAccuracy)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col">
          <h3 className="text-lg font-semibold mb-6">Recent Workflows</h3>
          <div className="flex-1 space-y-4">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="flex items-center p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mr-4">
                  <Database className="w-5 h-5 text-purple-400" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-sm">Customer_Churn_Q3.csv</h4>
                  <p className="text-xs text-gray-400">Random Forest • 94% Accuracy</p>
                </div>
                <div className="text-xs text-gray-500">2h ago</div>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 text-sm text-purple-400 hover:text-purple-300 transition-colors">
            View All Workflows →
          </button>
        </div>
      </div>
    </div>
  );
};
