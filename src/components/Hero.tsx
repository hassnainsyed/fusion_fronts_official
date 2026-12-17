import { useRef } from 'react';
import { Button } from './ui/button';
import { ArrowRight, MessageCircle } from 'lucide-react';
import NeuralNetwork from './NeuralNetwork';
import Logo3D from './Logo3D';
import { leaving, useScrub } from '@/motion/useScrub';

const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  // On wide screens the logo splits apart as the hero scrolls away, and tilts toward the mouse
  useScrub(ref, (p, el) => el.style.setProperty('--leaving', p.toFixed(4)), leaving);
  const tilt = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    e.currentTarget.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    e.currentTarget.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3));
  };

  return (
    <section
      id="home"
      ref={ref}
      onPointerMove={tilt}
      className="relative isolate min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ============ ANIMATED BACKGROUND ============ */}
      {/* Layer 1: base radial gradient wash */}
      <div
        aria-hidden
        className="absolute inset-0 -z-30"
        style={{
          background:
            'radial-gradient(1200px 800px at 15% 10%, hsl(var(--primary) / 0.10), transparent 60%), radial-gradient(1000px 700px at 85% 90%, hsl(var(--accent) / 0.08), transparent 60%)',
        }}
      />

      {/* Layer 2: dot-grid texture with radial fade */}
      <div
        aria-hidden
        className="absolute inset-0 -z-20 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(hsl(var(--foreground) / 0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          WebkitMaskImage:
            'radial-gradient(ellipse 90% 70% at 50% 40%, black 30%, transparent 85%)',
          maskImage:
            'radial-gradient(ellipse 90% 70% at 50% 40%, black 30%, transparent 85%)',
        }}
      />

      {/* Layer 3: three drifting gradient orbs */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
      >
        <div
          className="absolute rounded-full"
          style={{
            width: 520,
            height: 520,
            top: '-12%',
            left: '-10%',
            background:
              'radial-gradient(circle at 30% 30%, hsl(var(--primary)), transparent 70%)',
            filter: 'blur(80px)',
            mixBlendMode: 'screen',
            opacity: 0.55,
            animation: 'ff-drift-1 22s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 480,
            height: 480,
            bottom: '-15%',
            right: '-8%',
            background:
              'radial-gradient(circle at 60% 40%, hsl(var(--accent)), transparent 70%)',
            filter: 'blur(80px)',
            mixBlendMode: 'screen',
            opacity: 0.55,
            animation: 'ff-drift-2 26s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
        <div
          className="absolute rounded-full"
          style={{
            width: 380,
            height: 380,
            top: '30%',
            right: '20%',
            background:
              'radial-gradient(circle at 50% 50%, hsl(270 90% 65%), transparent 70%)',
            filter: 'blur(80px)',
            mixBlendMode: 'screen',
            opacity: 0.35,
            animation: 'ff-drift-3 30s ease-in-out infinite',
            willChange: 'transform',
          }}
        />
      </div>

      {/* Layer 4: live neural network */}
      <NeuralNetwork />

      {/* ============ CONTENT ============ */}
      <div className="relative container mx-auto px-4 pt-28 pb-16 lg:py-28 grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] items-center gap-8">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold mb-6 leading-tight">
            Your Creative &{' '}
            <span className="whitespace-nowrap bg-gradient-primary bg-clip-text text-transparent">
              AI-Powered
            </span>{' '}
            Development Partner
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl leading-relaxed">
            At FusionFronts, we fuse artificial intelligence with modern design and advanced development to build intelligent, high-impact digital solutions for clients around the world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start mb-12">
            <Button variant="hero" size="lg" className="text-lg px-8 py-6" asChild>
              <a href="#portfolio">
                View Our Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              asChild
            >
              <a href="#contact">
                <MessageCircle className="mr-2 h-5 w-5" />
                Get in Touch
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 max-w-2xl">
            <div className="animate-slide-up">
              <div className="text-4xl font-bold text-primary mb-2">35+</div>
              <div className="text-muted-foreground">Projects Completed</div>
            </div>
            <div className="animate-slide-up">
              <div className="text-4xl font-bold text-accent mb-2">100%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="animate-slide-up">
              <div className="text-4xl font-bold text-primary mb-2">3+</div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
          </div>
        </div>
        <Logo3D />
      </div>

      {/* Scroll indicator - hidden on mobile */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
