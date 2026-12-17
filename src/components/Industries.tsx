import { useRef, useState } from 'react';
import { Building2, ShoppingCart, CreditCard, Truck, Heart, GraduationCap, Home, Briefcase, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

const industries = [
  {
    icon: ShoppingCart,
    title: "E-commerce",
    description: "Online stores and marketplaces",
    ideas: [
      ["Smart product search", "Shoppers describe what they want in their own words and still find it."],
      ["Personal recommendations", "Suggest products based on what each visitor browses and buys."],
      ["Order support chatbot", "Answer delivery, return and sizing questions at any hour."],
    ],
  },
  {
    icon: CreditCard,
    title: "FinTech",
    description: "Financial services and applications",
    ideas: [
      ["Unusual activity alerts", "Flag transactions that don't fit a customer's normal pattern for review."],
      ["Document reading", "Pull names, dates and totals out of statements and invoices."],
      ["Spending insights", "Sort transactions automatically and explain them in plain language."],
    ],
  },
  {
    icon: Heart,
    title: "Healthcare",
    description: "Medical platforms and solutions",
    ideas: [
      ["Appointment assistant", "Book, reschedule and remind patients without phone calls."],
      ["Visit note summaries", "Turn long notes into short drafts for staff to check and approve."],
      ["Patient intake forms", "Collect and organise details before the visit begins."],
    ],
  },
  {
    icon: Truck,
    title: "Logistics",
    description: "Supply chain and delivery services",
    ideas: [
      ["Delivery time prediction", "Estimate arrivals from past routes and current conditions."],
      ["Demand forecasting", "Plan stock and drivers ahead of busy periods."],
      ["Paperwork automation", "Read waybills and delivery notes straight into your system."],
    ],
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "Learning management systems",
    ideas: [
      ["Course study assistant", "Answer student questions using your own course material."],
      ["Quiz generation", "Draft practice questions from lessons for teachers to review."],
      ["Adaptive learning paths", "Suggest the next lesson based on how each student is doing."],
    ],
  },
  {
    icon: Home,
    title: "Real Estate",
    description: "Property management platforms",
    ideas: [
      ["Property matching", "Match buyers to listings from a simple description of their needs."],
      ["Listing writer", "Draft clear property descriptions from photos and basic details."],
      ["Enquiry assistant", "Answer common questions and book viewings automatically."],
    ],
  },
  {
    icon: Building2,
    title: "Enterprise",
    description: "Corporate solutions and dashboards",
    ideas: [
      ["Company knowledge search", "Let staff ask questions and get answers from internal documents."],
      ["Conversational dashboards", "Ask for a number or a chart instead of building a report."],
      ["Workflow automation", "Route approvals, emails and data entry without manual steps."],
    ],
  },
  {
    icon: Briefcase,
    title: "Startups",
    description: "Innovative business solutions",
    ideas: [
      ["AI features in your MVP", "Launch with one useful AI feature and test it with real users."],
      ["Support chatbot", "Handle common questions while your team stays small."],
      ["Feedback analysis", "Group reviews and messages into themes you can act on."],
    ],
  },
];

const Industries = () => {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + industries.length) % industries.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  const discuss = (industry: string, ideas: string[][]) => {
    window.dispatchEvent(new CustomEvent('ff:brief', {
      detail: `I'd like to talk about AI for ${industry}. Ideas I'm interested in:\n${ideas.map(([t]) => `- ${t}`).join('\n')}\n\nAbout my project: `,
    }));
  };

  return (
    <section id="industries" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            AI for Your <span className="bg-gradient-primary bg-clip-text text-transparent">Industry</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Pick your industry to see where AI could help your business.
          </p>
        </div>

        <div role="tablist" aria-label="Industries" onKeyDown={onKeyDown} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {industries.map(({ icon: Icon, title, description }, index) => {
            const selected = index === active;
            return (
              <button
                key={title}
                ref={(el) => { tabs.current[index] = el; }}
                type="button"
                role="tab"
                id={`industry-tab-${index}`}
                aria-selected={selected}
                aria-controls={`industry-panel-${index}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={`flex flex-col items-center text-center p-4 md:p-6 rounded-lg border bg-card transition-colors duration-300 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  selected ? 'border-accent shadow-glow' : 'border-border hover:border-primary/50'
                }`}
              >
                <Icon aria-hidden className={`h-8 w-8 mb-4 transition-colors duration-300 ${selected ? 'text-accent' : 'text-primary'}`} />
                <span className="font-semibold text-lg mb-2">{title}</span>
                <span className="text-sm text-muted-foreground">{description}</span>
              </button>
            );
          })}
        </div>

        {industries.map(({ title, ideas }, index) => (
          <div
            key={title}
            role="tabpanel"
            id={`industry-panel-${index}`}
            aria-labelledby={`industry-tab-${index}`}
            hidden={index !== active}
            className="mt-6 rounded-2xl border border-accent/30 bg-gradient-secondary p-6 md:p-8 animate-fade-in"
          >
            <h3 className="flex items-center gap-3 text-2xl font-bold mb-6">
              <Sparkles aria-hidden className="h-6 w-6 text-accent shrink-0" />
              AI ideas for {title}
            </h3>
            <ul className="grid md:grid-cols-3 gap-6 mb-8">
              {ideas.map(([name, text]) => (
                <li key={name}>
                  <h4 className="font-semibold text-lg mb-1">{name}</h4>
                  <p className="text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>
            <Button variant="hero" asChild>
              <a href="#contact" onClick={() => discuss(title, ideas)}>
                Discuss these ideas
                <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
            </Button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Industries;
