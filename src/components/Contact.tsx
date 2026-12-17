import { lazy, Suspense, useEffect, useState, useRef } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toasts';

// Only needed once someone starts filling in the form
const Toaster = lazy(() => import('./ui/toaster').then((m) => ({ default: m.Toaster })));

const Contact = () => {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [sending, setSending] = useState(false);
  const [started, setStarted] = useState(false);

  // "Discuss these ideas" in the industries section starts the message for the visitor
  useEffect(() => {
    const onBrief = (e: Event) => {
      const message = (e as CustomEvent<string>).detail;
      setFormData((prev) => ({ ...prev, message }));
    };
    window.addEventListener('ff:brief', onBrief);
    return () => window.removeEventListener('ff:brief', onBrief);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const form = formRef.current;
    if (!form || sending) return;
    setSending(true);

    // Loaded only when someone sends a message, to keep the first visit light
    import('@emailjs/browser')
      .then(({ default: emailjs }) => emailjs
      .sendForm('service_xx9zz2h', 'template_ur1u7tv', form, {
        publicKey: 're5xAA-1bG2TAEtJO',
      }))
      .then(
        () => {
          toast({
            title: "Message Sent!",
            description: "Thank you for reaching out. We'll get back to you within 24 hours.",
          });
          setFormData({ name: '', email: '', company: '', message: '' });
        },
        (error) => {
          console.error("EmailJS:", error);
          toast({
            title: "Failed to Send",
            description: "Please email us at fusionfrontsofficial@gmail.com or call +92 324 4494808 instead.",
            variant: "destructive",
          });
        }
      )
      .finally(() => setSending(false));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo: { icon: JSX.Element; title: string; details: string; description: string; href?: string }[] = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email Us",
      details: "fusionfrontsofficial@gmail.com",
      description: "Send us an email anytime",
      href: "mailto:fusionfrontsofficial@gmail.com"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      title: "Call Us",
      details: "+92 324 4494808",
      description: "Talk to our team directly",
      href: "tel:+923244494808"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      details: "Remote First",
      description: "Serving clients worldwide"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Response",
      details: "Within 24 hours",
      description: "We're quick to respond"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-secondary/50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Get In <span className="bg-gradient-primary bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to start your next AI-powered project? Let's discuss how we can help bring your vision to life.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl">Send us a message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll get back to you as soon as possible.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form ref={formRef} onFocus={() => setStarted(true)} onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Full Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      autoComplete="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="bg-background border-border"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Email Address *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      autoComplete="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className="bg-background border-border"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium mb-2">
                    Company/Organization
                  </label>
                  <Input
                    id="company"
                    name="company"
                      autoComplete="organization"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your Company"
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-2">
                    Project Details *
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell us about your project, timeline, and any specific requirements..."
                    rows={6}
                    className="bg-background border-border"
                  />
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={sending}>
                  <Send className="mr-2 h-5 w-5" />
                  {sending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-6">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">Let's Start a Conversation</h3>
              <p className="text-muted-foreground leading-relaxed">
                Whether you need a complete rebrand, a new website, or an AI-powered application, 
                we're here to help. Our team is passionate about creating intelligent digital solutions that 
                drive real business results.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="bg-card border-border hover:border-primary/50 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-primary">
                        {info.icon}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-semibold mb-1">{info.title}</h4>
                        <p className="text-primary font-medium mb-1 break-words">
                          {info.href ? <a href={info.href} className="hover:underline whitespace-nowrap text-sm xl:text-[0.9rem]">{info.details}</a> : info.details}
                        </p>
                        <p className="text-sm text-muted-foreground">{info.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-secondary rounded-lg border border-border">
              <h3 className="font-semibold text-lg mb-3">Why Choose FusionFronts?</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>✅ AI-powered solutions & automation</li>
                <li>✅ 100% client satisfaction rate</li>
                <li>✅ Fast turnaround times</li>
                <li>✅ Transparent communication</li>
                <li>✅ Ongoing support and maintenance</li>
                <li>✅ Competitive pricing</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {started && <Suspense><Toaster /></Suspense>}
    </section>
  );
};

export default Contact;
