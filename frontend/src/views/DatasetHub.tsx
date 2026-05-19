import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, File, AlertCircle, CheckCircle2, ChevronRight, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

export const DatasetHub = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!file) return;
    setIsUploading(true);
    
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      // Pass file data via state or context in real app, here we just navigate
      navigate('/analytics');
    }, 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Import Intelligence Data</h1>
          <p className="text-gray-400">Upload your raw datasets to begin the automated analysis pipeline.</p>
        </div>
        <div className="flex items-center space-x-2 text-sm">
          <span className="bg-white/10 text-white px-3 py-1 rounded-full border border-white/10">CSV</span>
          <span className="bg-white/10 text-white px-3 py-1 rounded-full border border-white/10">XLSX</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div 
            className={`glass-panel border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center text-center transition-all ${
              isDragging ? 'border-purple-500 bg-purple-500/10' : 'border-white/20 hover:border-purple-400/50'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
          >
            <input 
              type="file" 
              accept=".csv" 
              className="hidden" 
              ref={fileInputRef}
              onChange={handleFileSelect}
            />
            
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6 border border-white/10">
              <UploadCloud className="w-10 h-10 text-purple-400" />
            </div>
            
            <h3 className="text-xl font-semibold mb-2">Drag & Drop your dataset here</h3>
            <p className="text-gray-400 mb-6 max-w-md">
              Securely upload your data for processing. Our cognitive engine will automatically detect features, targets, and data types.
            </p>
            
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-6 py-2 rounded-full font-medium transition-all"
            >
              Browse Files
            </button>
          </div>

          {file && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-panel p-4 rounded-xl flex items-center justify-between border border-purple-500/30"
            >
              <div className="flex items-center space-x-4">
                <div className="bg-purple-500/20 p-3 rounded-lg">
                  <File className="w-6 h-6 text-purple-400" />
                </div>
                <div>
                  <h4 className="font-medium text-white">{file.name}</h4>
                  <p className="text-sm text-gray-400">{(file.size / 1024).toFixed(2)} KB • CSV Format</p>
                </div>
              </div>
              <CheckCircle2 className="w-6 h-6 text-green-400" />
            </motion.div>
          )}

          <div className="flex justify-end">
            <button
              onClick={handleUpload}
              disabled={!file || isUploading}
              className={`flex items-center px-8 py-3 rounded-full font-semibold transition-all ${
                file && !isUploading 
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-500 hover:to-blue-500 ai-glow' 
                  : 'bg-white/5 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isUploading ? (
                <>
                  <Activity className="w-5 h-5 mr-2 animate-spin" />
                  Analyzing Data...
                </>
              ) : (
                <>
                  Initiate AI Analysis
                  <ChevronRight className="ml-2 w-5 h-5" />
                </>
              )}
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl">
            <h3 className="text-lg font-semibold mb-4 flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-blue-400" />
              Upload Guidelines
            </h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 mr-3 flex-shrink-0" />
                <p>Ensure the first row contains column headers.</p>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 mr-3 flex-shrink-0" />
                <p>Missing values will be automatically handled by the preprocessing module.</p>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 mr-3 flex-shrink-0" />
                <p>Maximum file size supported for immediate analysis is 50MB.</p>
              </li>
              <li className="flex items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 mr-3 flex-shrink-0" />
                <p>Data is encrypted and temporarily stored only during the active session.</p>
              </li>
            </ul>
          </div>
          
          <div className="glass-panel p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent">
            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">Automated Steps</h3>
            <div className="space-y-3 mt-4">
              {['Data Validation', 'Type Inference', 'Null Imputation', 'Feature Scaling'].map((step, i) => (
                <div key={i} className="flex items-center text-sm text-gray-400">
                  <div className="w-6 h-6 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mr-3 text-xs">
                    {i + 1}
                  </div>
                  {step}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
