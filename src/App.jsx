import { useState, useEffect, useCallback } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import EngineeredSection from './components/EngineeredSection';
import HomeSections from './components/HomeSections';
import Footer from './components/Footer';

import WorkPage from './pages/WorkPage';
import CaseStudyPage from './pages/CaseStudyPage';
import ServicesPage from './pages/ServicesPage';
import ProcessPage from './pages/ProcessPage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';
import BlogPage from './pages/BlogPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ArchitecturePage from './pages/ArchitecturePage';
import ContactPage from './pages/ContactPage';
import GoogleAdsPage from './pages/GoogleAdsPage';
import MetaAdsPage from './pages/MetaAdsPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import { SERVICE_PAGES_BY_PATH } from './data/servicePagesData';
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import RefundPage from './pages/RefundPage';

const ROUTE_TITLES = {
  '/': 'Maha Digital Hub — Custom Websites, E-Commerce & Startup MVPs',
  '/work': 'Concept Work | Maha Digital Hub',
  '/case-study': 'Éloraine de Lys Case Study | Maha Digital Hub',
  '/services': 'Services | Maha Digital Hub',
  '/services/google-ads': 'Google Ads Agency in Hyderabad | Maha Digital Hub',
  '/services/meta-ads': 'Meta Ads (Facebook & Instagram) Agency in Hyderabad | Maha Digital Hub',
  '/process': 'Process | Maha Digital Hub',
  '/pricing': 'Pricing | Maha Digital Hub',
  '/about': 'About | Maha Digital Hub',
  '/careers': 'Careers | Maha Digital Hub',
  '/blog': 'Blog | Maha Digital Hub',
  '/login': 'Log in | Maha Digital Hub',
  '/signup': 'Sign up | Maha Digital Hub',
  '/architecture': 'How I Build | Maha Digital Hub',
  '/contact': 'Start a Project | Maha Digital Hub',
  '/privacy': 'Privacy Policy | Maha Digital Hub',
  '/terms': 'Terms of Service | Maha Digital Hub',
  '/refund': 'Refund Policy | Maha Digital Hub',
};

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
      'Maha Digital Hub — Custom Websites, E-Commerce & Startup MVPs';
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
        return <ServicesPage onNavigate={navigate} />;
      case '/services/google-ads':
        return <GoogleAdsPage onNavigate={navigate} />;
      case '/services/meta-ads':
        return <MetaAdsPage onNavigate={navigate} />;
      case '/process':
        return <ProcessPage onNavigate={navigate} />;
      case '/pricing':
        return <PricingPage onNavigate={navigate} />;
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
        return (
          <>
            <Hero onNavigate={navigate} />
            <EngineeredSection />
            <HomeSections onNavigate={navigate} />
          </>
        );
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
