import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Interview from './pages/Interview';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import Jobs from './pages/Jobs';
import Assessment from './pages/Assessment';
import CareerAdvisor from './pages/CareerAdvisor';
import BackupPlan from './pages/BackupPlan';
import Login from './pages/Login';
import Signup from './pages/Signup';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import PracticeCoding from './pages/PracticeCoding';
import PracticeAptitude from './pages/PracticeAptitude';
import PracticeCommunication from './pages/PracticeCommunication';
import PracticeCS from './pages/PracticeCS';
import Roadmap from './pages/Roadmap';
import Leaderboard from './pages/Leaderboard';
import Settings from './pages/Settings';
import AssessmentResult from './pages/AssessmentResult';
import Analytics from './pages/Analytics';

function AppContent() {
  return (
    <div className="app-container">
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 200px)' }}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          <Route path="/onboarding" element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          } />
          <Route path="/roadmap" element={
            <ProtectedRoute>
              <Roadmap />
            </ProtectedRoute>
          } />
          <Route path="/assessment" element={
            <ProtectedRoute>
              <Assessment />
            </ProtectedRoute>
          } />
          <Route path="/dashboard" element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } />
          <Route path="/resume" element={
            <ProtectedRoute>
              <ResumeAnalyzer />
            </ProtectedRoute>
          } />
          <Route path="/jobs" element={
            <ProtectedRoute>
              <Jobs />
            </ProtectedRoute>
          } />
          <Route path="/interview" element={
            <ProtectedRoute>
              <Interview />
            </ProtectedRoute>
          } />
          <Route path="/career-advisor" element={
            <ProtectedRoute>
              <CareerAdvisor />
            </ProtectedRoute>
          } />
          <Route path="/backup-plan" element={
            <ProtectedRoute>
              <BackupPlan />
            </ProtectedRoute>
          } />
          <Route path="/practice/coding" element={
            <ProtectedRoute>
              <PracticeCoding />
            </ProtectedRoute>
          } />
          <Route path="/practice/aptitude" element={
            <ProtectedRoute>
              <PracticeAptitude />
            </ProtectedRoute>
          } />
          <Route path="/practice/communication" element={
            <ProtectedRoute>
              <PracticeCommunication />
            </ProtectedRoute>
          } />
          <Route path="/practice/cs" element={
            <ProtectedRoute>
              <PracticeCS />
            </ProtectedRoute>
          } />
          <Route path="/leaderboard" element={
            <ProtectedRoute>
              <Leaderboard />
            </ProtectedRoute>
          } />
          <Route path="/assessment/result" element={
            <ProtectedRoute>
              <AssessmentResult />
            </ProtectedRoute>
          } />
          <Route path="/settings" element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          } />
          <Route path="/analytics" element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
}

export default App;
