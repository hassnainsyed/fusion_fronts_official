import { useRef } from 'react';
import { useScrub } from '@/motion/useScrub';

const statement =
  'FusionFronts is a small team of developers, designers and AI engineers. We join artificial intelligence with modern design to build digital products that work.'.split(' ');

const facts = [
  ['35+', 'projects delivered'],
  ['15+', 'clients'],
  ['3+', 'years of experience'],
];

const values = [
  ['AI where it helps', 'We add it when it saves time or makes the product better.'],
  ['Clear goals', 'Every project starts with what it should do for your business.'],
  ['Open communication', 'You always know what we are working on and why.'],
  ['Quality first', 'We check the details before your customers see them.'],
];

const About = () => {
  const ref = useRef<HTMLHeadingElement>(null);
  // Words fill in one after another while the statement crosses the screen
  useScrub(
    ref,
    (p, el) => [...el.children].forEach((w, i) => {
      (w as HTMLElement).style.opacity = String(0.28 + 0.72 * Math.min(1, Math.max(0, p * (statement.length + 5) - i) / 5));
    }),
    (r, vh) => (vh * 0.85 - r.top) / (vh * 0.35 + r.height * 0.75),
  );
  return (
    <section id="about" className="ff-section ff-field-red">
      <div className="ff-wrap">
        <h2 ref={ref} className="ff-statement">
          {statement.map((w, i) => <span key={i}>{w} </span>)}
        </h2>
        <dl className="mt-16 md:mt-28 grid grid-cols-1 sm:grid-cols-3 gap-8">
          {facts.map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse justify-end">
              <dt className="text-lg font-medium">{label}</dt>
              <dd className="ff-number">{n}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-16 md:mt-24 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {values.map(([name, text]) => (
            <li key={name}>
              <h3 className="text-xl font-bold">{name}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default About;
