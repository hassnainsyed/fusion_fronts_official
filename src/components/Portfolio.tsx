import type { ReactNode } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { CheckCircle, ExternalLink, Info, Sparkles, XCircle } from 'lucide-react';
import namazSmall from '@/assets/optimized/namaz360-640.webp';
import namazMedium from '@/assets/optimized/namaz360-800.webp';
import namazLarge from '@/assets/optimized/namaz360-1280.webp';
import cardSmall from '@/assets/optimized/card-marketplace-640.webp';
import cardMedium from '@/assets/optimized/card-marketplace-800.webp';
import cardLarge from '@/assets/optimized/card-marketplace-1280.webp';

/** Drawn in code, so it weighs nothing and stays sharp */
const ToastArt = () => (
  <div aria-hidden className="w-full h-full flex flex-col items-center justify-center gap-3 px-6 bg-gradient-to-br from-primary/25 via-background to-accent/20">
    {[
      { icon: <CheckCircle className="h-5 w-5 text-accent" />, text: 'Profile saved', bar: 'bg-accent w-3/4' },
      { icon: <Info className="h-5 w-5 text-primary" />, text: 'New message received', bar: 'bg-primary w-1/2' },
      { icon: <XCircle className="h-5 w-5 text-destructive" />, text: 'Connection lost', bar: 'bg-destructive w-1/4' },
    ].map((t) => (
      <div key={t.text} className="w-full max-w-xs rounded-lg border border-border bg-card overflow-hidden shadow-glow">
        <div className="flex items-center gap-3 px-4 py-3 text-sm font-medium">{t.icon}{t.text}</div>
        <div className={`h-1 ${t.bar}`} />
      </div>
    ))}
  </div>
);

const DashboardArt = () => (
  <div aria-hidden className="w-full h-full flex items-center justify-center p-6 bg-gradient-to-br from-accent/20 via-background to-primary/25">
    <div className="w-full max-w-md h-full rounded-lg border border-border bg-card p-4 flex gap-4 shadow-glow">
      <div className="w-8 flex flex-col gap-3">
        <div className="h-8 rounded-md bg-gradient-primary" />
        {[0, 1, 2, 3].map((i) => <div key={i} className="h-3 rounded bg-secondary" />)}
      </div>
      <div className="flex-1 flex flex-col gap-4">
        <div className="grid grid-cols-3 gap-3">
          {['bg-primary w-2/3', 'bg-accent w-1/2', 'bg-primary w-3/4'].map((c, i) => (
            <div key={i} className="rounded-md bg-secondary/60 p-2">
              <div className="h-1.5 w-1/2 rounded bg-muted-foreground/40 mb-2" />
              <div className={`h-3 rounded ${c}`} />
            </div>
          ))}
        </div>
        <div className="flex-1 flex items-end gap-2">
          {[35, 55, 42, 70, 60, 88, 76, 100].map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-primary" style={{ height: `${h}%`, opacity: 0.45 + h / 200 }} />
          ))}
        </div>
      </div>
    </div>
  </div>
);

interface Project {
  title: string;
  description: string;
  aiIdea: string;
  link?: string;
  tags: string[];
  image?: { small: string; medium: string; large: string; alt: string };
  art?: ReactNode;
}

const projects: Project[] = [
  {
    title: "React Native Toastify",
    description:
      "A highly popular React Native toast notification library with over 20 million downloads worldwide, offering customizable and user-friendly alerts for mobile apps.",
    link: "https://www.npmjs.com/package/toastify-react-native",
    aiIdea: "Alerts that learn which messages matter to each user and group the rest.",
    art: <ToastArt />,
    tags: ["React Native", "Library", "UI/UX", "Notifications"],
  },
  {
    title: "Namaz 360 App",
    link: "https://play.google.com/store/apps/details?id=com.codex.prayer",
    description:
      "A full-fledged Islamic app with namaz alerts, Quran access, Hadith collections, and Islamic books management — designed for global users.",
    aiIdea: "Search Quran and Hadith by meaning, with the source shown for every result.",
    image: { small: namazSmall, medium: namazMedium, large: namazLarge, alt: "Namaz 360 Islamic mobile app artwork with prayer, Quran and compass" },
    tags: ["React Native", "Mobile App", "Islamic", "Productivity"],
  },
  {
    title: "Card Marketplace Platform",
    description:
      "A full-featured marketplace with buy/sell interface, user dashboard, and responsive UI. Built with React.js and modern design principles.",
    aiIdea: "Snap a photo of a card to identify it and fill in the listing.",
    image: { small: cardSmall, medium: cardMedium, large: cardLarge, alt: "Card Marketplace Platform artwork with collectible trading cards" },
    tags: ["React.js", "UI/UX", "E-commerce", "Responsive"],
  },
  {
    title: "SaaS Dashboard Design",
    description:
      "Interactive UI/UX designs for SaaS dashboards and mobile apps with focus on user experience and functionality.",
    aiIdea: "Ask a question in plain language and get the right chart back.",
    art: <DashboardArt />,
    tags: ["UI/UX", "Dashboard", "SaaS", "Mobile"],
  },
];

const Portfolio = () => (
  <section id="portfolio" className="py-24 bg-secondary/50">
    <div className="container mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Our <span className="bg-gradient-primary bg-clip-text text-transparent">Work</span>
        </h2>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Web, mobile and design projects, and how AI could take each one further.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <Card
            key={project.title}
            className="flex flex-col bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-large group overflow-hidden"
          >
            <div className="h-64 overflow-hidden bg-secondary">
              {project.image ? (
                <img
                  src={project.image.small}
                  srcSet={`${project.image.small} 640w, ${project.image.medium} 800w, ${project.image.large} 1280w`}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  width={1280}
                  height={853}
                  loading="lazy"
                  decoding="async"
                  alt={project.image.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              ) : project.art}
            </div>

            <CardHeader>
              <CardTitle className="text-2xl group-hover:text-primary transition-colors">
                {project.title}
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                {project.description}
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col flex-1 gap-5">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm border border-primary/30">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-auto flex gap-3 rounded-lg border border-accent/30 bg-accent/10 p-4">
                <Sparkles aria-hidden className="h-5 w-5 mt-0.5 text-accent shrink-0" />
                <p className="text-sm">
                  <span className="font-semibold text-accent">AI idea: </span>
                  {project.aiIdea}
                </p>
              </div>
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} (opens in a new tab)`}
                  className="inline-flex items-center justify-center gap-2 self-stretch sm:self-start rounded-md border border-primary/50 px-5 py-2.5 text-sm font-medium text-primary transition-colors hover:bg-primary/10"
                >
                  View project
                  <ExternalLink aria-hidden className="h-4 w-4" />
                </a>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default Portfolio;
