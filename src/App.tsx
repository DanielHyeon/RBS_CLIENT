import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import { LandingPage } from './components/LandingPage';
import { CorporateDashboard } from './components/corporate/CorporateDashboard';
import { PersonalDashboard } from './components/personal/PersonalDashboard';
import { ProjectDetail } from './components/ProjectDetail';
import { FileUpload } from './components/FileUpload';
import { ExcelMapping } from './components/ExcelMapping';
import { DocumentGeneration } from './components/DocumentGeneration';
import { TemplateManager } from './components/admin/TemplateManager';
import { QualityReport } from './components/QualityReport';

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/corporate" element={<CorporateDashboard />} />
          <Route path="/personal" element={<PersonalDashboard />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="/project/:id/upload" element={<FileUpload />} />
          <Route path="/project/:id/excel" element={<ExcelMapping />} />
          <Route path="/project/:id/generate" element={<DocumentGeneration />} />
          <Route path="/project/:id/quality" element={<QualityReport />} />
          <Route path="/admin/templates" element={<TemplateManager />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
