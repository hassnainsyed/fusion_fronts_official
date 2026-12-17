import { useRef, type ReactNode } from 'react';
import { Check, Info, X } from 'lucide-react';
import StretchHeading from './StretchHeading';
import { entering, useScrub } from '@/motion/useScrub';
import namazSmall from '@/assets/optimized/namaz360-640.webp';
import namazLarge from '@/assets/optimized/namaz360-1280.webp';
import cardSmall from '@/assets/optimized/card-marketplace-640.webp';
import cardLarge from '@/assets/optimized/card-marketplace-1280.webp';

const Photo = ({ small, large, alt }: { small: string; large: string; alt: string }) => (
  <img
    src={small}
    srcSet={`${small} 640w, ${large} 1280w`}
    sizes="(min-width: 1024px) 55vw, 100vw"
    width={1280}
    height={853}
    loading="lazy"
    decoding="async"
    alt={alt}
    className="w-full h-full object-cover"
  />
);

const ToastArt = () => (
  <div aria-hidden className="ff-toasts">
    {[
      [<Check key="i" />, 'Profile saved', 'blue'],
      [<Info key="i" />, 'New message', 'ink'],
      [<X key="i" />, 'Connection lost', 'red'],
    ].map(([icon, text, tone], i) => (
      <div key={i} data-tone={tone} style={{ '--i': i } as React.CSSProperties}>{icon}{text}</div>
    ))}
  </div>
);

const ChartArt = () => (
  <div aria-hidden className="ff-chart">
    {[34, 52, 43, 68, 58, 84, 73, 100].map((h, i) => (
      <div key={i} style={{ height: `${h}%`, '--i': i } as React.CSSProperties} />
    ))}
  </div>
);

interface Project {
  title: string;
  text: string;
  tags: string;
  aiIdea: string;
  tone: 'fog' | 'ink' | 'red' | 'blue';
  art: ReactNode;
  credit?: ReactNode;
}

const projects: Project[] = [
  {
    title: 'React Native Toastify',
    text: 'Toast notifications for React Native, with over 20 million downloads.',
    tags: 'React Native, library, notifications',
    aiIdea: 'Alerts that learn which messages matter to each user and group the rest.',
    tone: 'fog',
    art: <ToastArt />,
    credit: (
      <>
        Created by our former teammate Zahid Ali.{' '}
        <a href="https://www.npmjs.com/package/toastify-react-native" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">View on npm</a>
      </>
    ),
  },
  {
    title: 'Namaz 360 App',
    text: 'Prayer alerts, Quran, Hadith and Islamic books in one mobile app.',
    tags: 'React Native, mobile app',
    aiIdea: 'Search Quran and Hadith by meaning, with the source shown for every result.',
    tone: 'ink',
    art: <Photo small={namazSmall} large={namazLarge} alt="Namaz 360 Islamic mobile app artwork with prayer, Quran and compass" />,
  },
  {
    title: 'Card Marketplace',
    text: 'A place to buy and sell collectible cards, with a dashboard for every user.',
    tags: 'React.js, e-commerce, UI/UX',
    aiIdea: 'Snap a photo of a card to identify it and fill in the listing.',
    tone: 'red',
    art: <Photo small={cardSmall} large={cardLarge} alt="Card Marketplace Platform artwork with collectible trading cards" />,
  },
  {
    title: 'SaaS Dashboards',
    text: 'Interface design for SaaS products that makes busy data easy to read.',
    tags: 'UI/UX, dashboards, mobile',
    aiIdea: 'Ask a question in plain language and get the right chart back.',
    tone: 'blue',
    art: <ChartArt />,
  },
];

const Panel = ({ project }: { project: Project }) => {
  const ref = useRef<HTMLElement>(null);
  useScrub(ref, (p, el) => el.style.setProperty('--p', p.toFixed(4)), entering);
  return (
    <article ref={ref} className={`ff-panel ff-tone-${project.tone}`}>
      <div className="ff-panel-text">
        <h3 className="ff-title-lg">{project.title}</h3>
        <p className="ff-lead mt-5">{project.text}</p>
        {project.credit && <p className="mt-4">{project.credit}</p>}
        <p className="mt-8 max-w-md"><strong>AI idea:</strong> {project.aiIdea}</p>
        <p className="mt-4 text-sm">{project.tags}</p>
      </div>
      <div className="ff-panel-art">{project.art}</div>
    </article>
  );
};

const Portfolio = () => (
  <section id="portfolio" className="bg-background">
    <div className="ff-wrap pt-24 md:pt-40 pb-12 md:pb-20">
      <StretchHeading>Our work</StretchHeading>
    </div>
    {projects.map((p) => <Panel key={p.title} project={p} />)}
  </section>
);

export default Portfolio;
