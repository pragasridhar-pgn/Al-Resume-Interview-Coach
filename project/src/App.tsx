import { AuthProvider } from './contexts/AuthContext';
import { useCurrentPath } from './hooks/useNavigate';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Contact from './pages/Contact';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import InterviewPractice from './pages/InterviewPractice';
import Templates from './pages/Templates';

function AppContent() {
  const path = useCurrentPath();

  const renderPage = () => {
    switch (path) {
      case '/login':
        return <Login />;
      case '/signup':
        return <Signup />;
      case '/dashboard':
        return <Dashboard />;
      case '/contact':
        return <Contact />;
      case '/resume-analyzer':
        return <ResumeAnalyzer />;
      case '/interview-practice':
        return <InterviewPractice />;
      case '/templates':
        return <Templates />;
      default:
        return <Home />;
    }
  };

  const showNavAndFooter = !['/login', '/signup'].includes(path);

  return (
    <div className="min-h-screen">
      {showNavAndFooter && <Navbar />}
      {renderPage()}
      {showNavAndFooter && <Footer />}
      {showNavAndFooter && <Chatbot />}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
