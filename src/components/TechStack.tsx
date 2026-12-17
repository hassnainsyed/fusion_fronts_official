import { useRef } from 'react';
import { FaCss3Alt, FaFigma, FaGitAlt, FaHtml5, FaJs, FaNodeJs, FaPython, FaReact } from 'react-icons/fa6';
import { SiLangchain, SiNextdotjs, SiRubyonrails, SiTailwindcss, SiTensorflow, SiTypescript, SiVite } from 'react-icons/si';
import { RiOpenaiFill } from 'react-icons/ri';
import type { IconType } from 'react-icons';
import StretchHeading from './StretchHeading';
import { useScrub } from '@/motion/useScrub';

const rows: [string, IconType][][] = [
  [['OpenAI API', RiOpenaiFill], ['LangChain', SiLangchain], ['Python', FaPython], ['TensorFlow', SiTensorflow], ['React.js', FaReact]],
  [['TypeScript', SiTypescript], ['Next.js', SiNextdotjs], ['Node.js', FaNodeJs], ['Tailwind CSS', SiTailwindcss], ['Figma', FaFigma]],
  [['Ruby on Rails', SiRubyonrails], ['JavaScript', FaJs], ['Vite', SiVite], ['HTML5', FaHtml5], ['CSS3', FaCss3Alt], ['Git', FaGitAlt]],
];

/** A line of names that slides sideways as the page scrolls, far enough to show every name. */
const Row = ({ items, reverse }: { items: [string, IconType][]; reverse: boolean }) => {
  const ref = useRef<HTMLUListElement>(null);
  useScrub(ref, (p, el) => {
    const spare = el.scrollWidth - window.innerWidth;
    const t = Math.min(1, Math.max(0, (p - 0.12) / 0.76));
    el.style.transform = `translate3d(${-spare * (reverse ? 1 - t : t)}px,0,0)`;
  });
  return (
    <ul ref={ref} className="ff-tech-row">
      {items.map(([name, Icon]) => <li key={name}><Icon aria-hidden />{name}</li>)}
    </ul>
  );
};

const TechStack = () => (
  <section id="tech-stack" className="ff-section bg-background overflow-hidden">
    <div className="ff-wrap">
      <StretchHeading>What we use</StretchHeading>
    </div>
    <div className="mt-12 md:mt-20">
      {rows.map((items, i) => <Row key={i} items={items} reverse={i === 1} />)}
    </div>
  </section>
);

export default TechStack;
