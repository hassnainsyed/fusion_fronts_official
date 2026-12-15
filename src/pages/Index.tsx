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

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
      <Hero />
      <Services />
      <Industries />
      <Portfolio />
      <TechStack />
      <Team />
      <About />
      <Testimonials />
      <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
