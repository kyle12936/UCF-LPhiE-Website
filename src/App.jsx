import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import About from './pages/About.jsx';
import Roster from './pages/Roster.jsx';
import ClassPage from './pages/ClassPage.jsx';
import Recruitment from './pages/Recruitment.jsx';

// To add a page: create it in src/pages/, add a <Route> below,
// and add a link in src/components/Navbar.jsx.
export default function App() {
  const { pathname } = useLocation();

  // Scroll to the top whenever the page changes.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<About />} />
          <Route path="/roster" element={<Roster />} />
          <Route path="/roster/:slug" element={<ClassPage />} />
          <Route path="/recruitment" element={<Recruitment />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
