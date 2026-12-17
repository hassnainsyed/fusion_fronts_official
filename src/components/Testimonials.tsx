import { useState } from 'react';
import StretchHeading from './StretchHeading';

const testimonials = [
  {
    name: 'Zahid Ali',
    role: 'Founder & CEO, Islam 360',
    content: 'The team at FusionFronts transformed our outdated platform into a cutting-edge application. Their technical expertise and creative approach made all the difference.',
  },
  {
    name: 'Syed Hammas Bukhari',
    role: 'CEO, BinaryNext Inc.',
    content: 'FusionFronts delivered exactly what we needed - a modern, responsive website that perfectly represents our brand.',
  },
  {
    name: 'Umair Ahmad',
    role: 'Manager, WeCreative Agency',
    content: 'Highly Recommended.',
  },
  {
    name: 'David Smith',
    role: 'Founder, E-commerce Plus',
    content: 'Our marketplace platform has been a huge success thanks to FusionFronts. The user experience they designed is intuitive and the functionality is flawless.',
  },
];

const Testimonials = () => {
  const [active, setActive] = useState(0);
  return (
    <section id="testimonials" className="ff-section bg-background">
      <div className="ff-wrap">
        <StretchHeading>What clients say</StretchHeading>
        <div className="ff-quotes mt-12 md:mt-20" aria-live="polite">
          {testimonials.map((t, i) => (
            <blockquote key={t.name} data-active={i === active}>“{t.content}”</blockquote>
          ))}
        </div>
        <div className="ff-people mt-12">
          {testimonials.map((t, i) => (
            <button key={t.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              <span>{t.name}</span>
              <small>{t.role}</small>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
