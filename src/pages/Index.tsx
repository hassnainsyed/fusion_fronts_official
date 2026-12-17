import { Suspense, useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import Industries from '@/components/Industries';
import Portfolio from '@/components/Portfolio';
import TechStack from '@/components/TechStack';
import Team from '@/components/Team';
import About from '@/components/About';
import Testimonials from '@/components/Testimonials';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

// Each Suspense lets the browser switch on one section at a time instead of freezing on the whole page
const Index = () => {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 1500);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className={`ff-home min-h-screen bg-background ${ready ? 'ff-ready' : ''}`}>
      <Navigation />
      <main>
      <Hero />
      <Suspense><Services /></Suspense>
      <Suspense><Industries /></Suspense>
      <Suspense><Portfolio /></Suspense>
      <Suspense><TechStack /></Suspense>
      <Suspense><Team /></Suspense>
      <Suspense><About /></Suspense>
      <Suspense><Testimonials /></Suspense>
      <Suspense><Contact /></Suspense>
      </main>
      <Suspense><Footer /></Suspense>
    </div>
  );
};

export default Index;
