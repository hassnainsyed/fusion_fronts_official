import { useState } from 'react';
import StretchHeading from './StretchHeading';

const services = [
  ['AI & Automation Solutions', 'Chatbots, assistants and workflows that take repetitive work off your team.'],
  ['Software Development', 'Custom web and mobile applications that grow with your business.'],
  ['Frontend Development', 'Fast, responsive interfaces in React and Next.js.'],
  ['Graphic Design', 'Logos, brand identity and marketing assets.'],
  ['UI/UX Design', 'Wireframes, prototypes and interfaces people find easy to use.'],
  ['Web Development', 'Complete websites and platforms, from first page to launch.'],
  ['Mobile-First Design', 'Layouts that work properly on every screen size.'],
];

const Services = () => {
  const [active, setActive] = useState(0);
  return (
    <section id="services" className="ff-section bg-background">
      <div className="ff-wrap">
        <StretchHeading>What we do</StretchHeading>
      </div>
      <ul className="mt-12 md:mt-20">
        {services.map(([name, text], i) => (
          <li
            key={name}
            data-active={i === active}
            data-tone={i % 2 ? 'blue' : 'red'}
            onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
            className="ff-service"
          >
            <div className="ff-wrap">
              <h3>{name}</h3>
              <div className="ff-service-text"><p>{text}</p></div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Services;
