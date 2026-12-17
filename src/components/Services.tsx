import { AppWindow, Bot, Code, Globe, Layers, Palette, Smartphone } from 'lucide-react';
import ServiceCard from './ServiceCard';

const Services = () => {
  const services = [
    {
      icon: <Bot className="h-12 w-12 text-accent" />,
      title: "AI & Automation Solutions",
      description: "We integrate AI, machine learning, and intelligent automation into your products — from smart chatbots to workflow automation that saves time and unlocks smarter decisions."
    },
    {
      icon: <AppWindow className="h-12 w-12 text-primary" />,
      title: "Software Development",
      description: "Custom web and mobile applications built with modern technologies and AI-assisted development practices to streamline workflows, enhance user experiences, and scale your business."
    },
    {
      icon: <Code className="h-12 w-12 text-accent" />,
      title: "Frontend Development",
      description: "Modern, AI-enhanced applications with responsive design and cutting-edge development practices."
    },
    {
      icon: <Palette className="h-12 w-12 text-primary" />,
      title: "Graphic Design",
      description: "Creative logos, brand identity, and marketing assets that make your business stand out in the crowd."
    },
    {
      icon: <Layers className="h-12 w-12 text-primary" />,
      title: "UI/UX Design",
      description: "User-centered design approaches, informed by AI-driven insights, with wireframes, prototypes, and intuitive interface design."
    },
    {
      icon: <Globe className="h-12 w-12 text-accent" />,
      title: "Web Development",
      description: "Full-featured websites and platforms with seamless user experiences and modern, intelligent functionality."
    },
    {
      icon: <Smartphone className="h-12 w-12 text-primary" />,
      title: "Mobile-First Design",
      description: "Responsive designs that work perfectly across all devices and screen sizes."
    },
  ];

  return (
    <section id="services" className="py-24 bg-secondary/50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            What We <span className="bg-gradient-primary bg-clip-text text-transparent">Do</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            We offer comprehensive, AI-powered digital solutions to help your business thrive in the digital landscape.
          </p>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} {...service} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Services;
