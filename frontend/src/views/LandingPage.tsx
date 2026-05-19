import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Brain, Sparkles, Zap, Shield, ArrowRight, Activity, Database, Network } from 'lucide-react';

export const LandingPage = () => {
  const navigate = useNavigate();

  const features = [
    { icon: <Brain className="w-8 h-8 text-purple-400" />, title: "Cognitive Engine", description: "Advanced machine learning algorithms that adapt to your data instantly." },
    { icon: <Database className="w-8 h-8 text-blue-400" />, title: "Smart Data Hub", description: "Automated preprocessing, cleaning, and feature engineering at scale." },
    { icon: <Network className="w-8 h-8 text-cyan-400" />, title: "Neural Analytics", description: "Deep visual insights and interactive correlations for complex datasets." },
    { icon: <Shield className="w-8 h-8 text-green-400" />, title: "Enterprise Grade", description: "Bank-level security with full audit trails for your predictive models." },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-hidden relative">
      {/* Background gradients */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-purple-900/20 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[40%] h-[50%] rounded-full bg-blue-900/10 blur-[150px] pointer-events-none" />
      
      {/* Navigation */}
      <nav className="relative z-10 flex justify-between items-center p-6 lg:px-24 border-b border-white/5">
        <div className="flex items-center space-x-3">
          <Activity className="w-8 h-8 text-purple-500" />
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
            Adaptive AI
          </span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-300">
          <a href="#features" className="hover:text-purple-400 transition">Capabilities</a>
          <a href="#workflow" className="hover:text-purple-400 transition">Neural Workflow</a>
          <a href="#enterprise" className="hover:text-purple-400 transition">Enterprise</a>
        </div>
        <button 
          onClick={() => navigate('/dashboard')}
          className="bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-2 rounded-full font-medium transition-all ai-glow"
        >
          Launch Workspace
        </button>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20 lg:pt-48 lg:pb-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/30 px-4 py-2 rounded-full mb-8"
        >
          <Sparkles className="w-4 h-4 text-purple-400" />
          <span className="text-sm font-medium text-purple-200">Next-Gen AutoML Platform v2.0</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl lg:text-7xl font-extrabold tracking-tight max-w-5xl mb-6"
        >
          Automate Intelligence with <br/>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
            Adaptive AI
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg lg:text-xl text-gray-400 max-w-2xl mb-10"
        >
          The enterprise-grade platform that instantly transforms raw data into predictive models. Upload, analyze, and deploy with zero manual engineering.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <button 
            onClick={() => navigate('/dataset')}
            className="group bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg flex items-center justify-center transition-all ai-glow"
          >
            Start Intelligence Pipeline
            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all">
            View Documentation
          </button>
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-24 bg-black/40 border-y border-white/5 px-6 lg:px-24">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Enterprise AI Capabilities</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Powerful automated workflows designed for data science teams and business leaders.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-2xl hover:bg-white/5 transition-colors border border-white/5"
            >
              <div className="bg-white/5 w-16 h-16 rounded-xl flex items-center justify-center mb-6 border border-white/10">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-12 px-6 lg:px-24 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <Activity className="w-5 h-5" />
          <span className="font-semibold">Adaptive AI &copy; 2026</span>
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms of Service</a>
          <a href="#" className="hover:text-white transition">Enterprise Contact</a>
        </div>
      </footer>
    </div>
  );
};
