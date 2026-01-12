import React, { Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatsAppSideButton from './components/WhatsAppSideButton';
import Footer from './components/Footer';

// Lazy Load Heavy Sections
const Authority = lazy(() => import('./components/Authority'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const Expert = lazy(() => import('./components/Expert'));
const Concierge = lazy(() => import('./components/Concierge'));
const Mechanism = lazy(() => import('./components/Mechanism'));
const Ecosystem = lazy(() => import('./components/Ecosystem'));
const DataVisualization = lazy(() => import('./components/DataVisualization'));
const Pricing = lazy(() => import('./components/Pricing'));
const FAQ = lazy(() => import('./components/FAQ'));

const SectionLoader = () => (
  <div className="w-full h-32 bg-[#020202] flex items-center justify-center">
    <div className="w-1.5 h-1.5 bg-white/10 rounded-full animate-pulse"></div>
  </div>
);

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-background font-sans text-textMain selection:bg-primary selection:text-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        
        <Suspense fallback={<SectionLoader />}>
          <Authority />
          <Testimonials />
          <Expert />
          <Concierge />
          <Mechanism />
          <Ecosystem />
          <Pricing />
          <DataVisualization />
          <FAQ />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppSideButton />
    </div>
  );
};

export default App;