import { useState, useEffect, useCallback } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import { ROUTE_TITLES } from './components/data';

import HomePage from './components/HomePage/HomePage';
import AboutPage from './components/AboutPage/AboutPage';
import ServicesPage from './components/ServicesPage/ServicesPage';
import GoogleAdsPage from './components/ServicesPage/GoogleAdsPage';
import MetaAdsPage from './components/ServicesPage/MetaAdsPage';
import ServiceDetailPage from './components/ServicesPage/ServiceDetailPage';
import { SERVICE_PAGES_BY_PATH } from './components/ServicesPage/data';
import WorkPage from './components/PortfolioPage/WorkPage';
import CaseStudyPage from './components/PortfolioPage/CaseStudyPage';
import ProcessPage from './components/ProcessPage/ProcessPage';
import ArchitecturePage from './components/ProcessPage/ArchitecturePage';
import CareersPage from './components/CareersPage/CareersPage';
import BlogPage from './components/BlogPage/BlogPage';
import ContactPage from './components/ContactPage/ContactPage';
import LoginPage from './components/AuthPage/LoginPage';
import SignupPage from './components/AuthPage/SignupPage';
import PrivacyPage from './components/LegalPage/PrivacyPage';
import TermsPage from './components/LegalPage/TermsPage';
import RefundPage from './components/LegalPage/RefundPage';

function parseRoute() {
  const pathname = (window.location.pathname || '/').toLowerCase();
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith('/')
      ? pathname.slice(0, -1)
      : pathname;

  const params = new URLSearchParams(window.location.search || '');
  const query = {};
  for (const [k, v] of params.entries()) {
    query[k] = v;
  }
  return { path: normalizedPath, query };
}

function App() {
  const [route, setRoute] = useState(() => parseRoute());

  useEffect(() => {
    document.title =
      ROUTE_TITLES[route.path] ||
      SERVICE_PAGES_BY_PATH[route.path]?.title ||
      'Maha Digital Hub — Custom Websites, E-Commerce & Digital Marketing';
  }, [route.path]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parseRoute());
      window.scrollTo({ top: 0, behavior: 'instant' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((target) => {
    if (!target) return;
    if (target.startsWith('http') || target.startsWith('mailto:')) {
      window.open(target, '_blank', 'noopener,noreferrer');
      return;
    }

    const nextUrl = target.startsWith('/') ? target : `/${target}`;
    if (window.location.pathname + window.location.search !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setRoute(parseRoute());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const renderPage = () => {
    switch (route.path) {
      case '/work':
        return <WorkPage onNavigate={navigate} />;
      case '/case-study':
        return <CaseStudyPage onNavigate={navigate} />;
      case '/services':
      case '/pricing':
        return <ServicesPage onNavigate={navigate} />;
      case '/services/google-ads':
        return <GoogleAdsPage onNavigate={navigate} />;
      case '/services/meta-ads':
        return <MetaAdsPage onNavigate={navigate} />;
      case '/process':
        return <ProcessPage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/careers':
        return <CareersPage onNavigate={navigate} />;
      case '/blog':
        return <BlogPage onNavigate={navigate} />;
      case '/login':
        return <LoginPage onNavigate={navigate} />;
      case '/signup':
        return <SignupPage onNavigate={navigate} />;
      case '/architecture':
        return <ArchitecturePage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage onNavigate={navigate} query={route.query} />;
      case '/privacy':
        return <PrivacyPage onNavigate={navigate} />;
      case '/terms':
        return <TermsPage onNavigate={navigate} />;
      case '/refund':
        return <RefundPage onNavigate={navigate} />;
      default:
        if (route.path === '/services/local-seo' || route.path === '/services/ai-seo') {
          return <ServiceDetailPage path="/services/seo" onNavigate={navigate} />;
        }
        if (SERVICE_PAGES_BY_PATH[route.path]) {
          return <ServiceDetailPage path={route.path} onNavigate={navigate} />;
        }
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0A1322] antialiased selection:bg-[#4F46E5]/15 selection:text-[#0A1322] flex flex-col">
      <Navbar onNavigate={navigate} currentPath={route.path} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <ToastContainer position="bottom-right" />
    </div>
  );
}

export default App;
