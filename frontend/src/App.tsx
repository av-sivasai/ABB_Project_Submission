import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { LandingPage } from './views/LandingPage';
import { AIWorkspace } from './views/AIWorkspace';
import { DatasetHub } from './views/DatasetHub';
import { SmartAnalytics } from './views/SmartAnalytics';
import { InsightEngine } from './views/InsightEngine';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<AIWorkspace />} />
          <Route path="/dataset" element={<DatasetHub />} />
          <Route path="/analytics" element={<SmartAnalytics />} />
          <Route path="/insights" element={<InsightEngine />} />
          <Route path="/settings" element={<div className="text-white">Settings Configuration</div>} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
