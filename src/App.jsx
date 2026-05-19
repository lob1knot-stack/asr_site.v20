import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Vacancies from './pages/Vacancies';
import Calculator from './pages/Calculator';
import ApplicationForm from './pages/ApplicationForm';
import Articles from './pages/knowledge-center/Articles';
import Auto from './pages/leasing/Auto';
import Solar from './pages/leasing/Solar';
import Special from './pages/leasing/Special';
import Partners from './pages/Partners';
import Terms from './pages/Terms';
import TeamPage from './pages/TeamPage';
import Reports from './pages/Reports';
import News from './pages/News';
import Contact from './pages/Contact';
import Products from './pages/Products';
import PleaseSelectPage from './pages/PleaseSelectPage';
import ScrollToTop from './components/ScrollToTop';
import AdminPanel from './admin/AdminPanel';
import VisualEditorOverlay from './components/VisualEditor';

function SiteLayout() {
  const isEditMode = sessionStorage.getItem('asr_visual_edit') === 'true';
  return (
    <div className={`app${isEditMode ? ' ve-active' : ''}`}>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vacancies" element={<Vacancies />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/apply" element={<ApplicationForm />} />
          <Route path="/knowledge-center/articles" element={<Articles />} />
          <Route path="/leasing/auto" element={<Auto />} />
          <Route path="/leasing/solar" element={<Solar />} />
          <Route path="/leasing/special" element={<Special />} />
          <Route path="/partners/all" element={<Partners type="all" />} />
          <Route path="/partners/dealers" element={<Partners type="dealers" />} />
          <Route path="/partners/suppliers" element={<Partners type="suppliers" />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/news" element={<News />} />
          <Route path="/product" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/please-select-page" element={<PleaseSelectPage />} />
        </Routes>
      </main>
      <Footer />
      <VisualEditorOverlay />
    </div>
  );
}

function AppRoutes() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');
  if (isAdmin) {
    return <Routes><Route path="/admin/*" element={<AdminPanel />} /></Routes>;
  }
  return <SiteLayout />;
}

function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <AppRoutes />
    </Router>
  );
}

export default App;
