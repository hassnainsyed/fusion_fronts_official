import { useRef, useState } from 'react';
import StretchHeading from './StretchHeading';

const industries = [
  {
    title: "E-commerce",
    ideas: [
      ["Smart product search", "Shoppers describe what they want in their own words and still find it."],
      ["Personal recommendations", "Suggest products based on what each visitor browses and buys."],
      ["Order support chatbot", "Answer delivery, return and sizing questions at any hour."],
    ],
  },
  {
    title: "FinTech",
    ideas: [
      ["Unusual activity alerts", "Flag transactions that don't fit a customer's normal pattern for review."],
      ["Document reading", "Pull names, dates and totals out of statements and invoices."],
      ["Spending insights", "Sort transactions automatically and explain them in plain language."],
    ],
  },
  {
    title: "Healthcare",
    ideas: [
      ["Appointment assistant", "Book, reschedule and remind patients without phone calls."],
      ["Visit note summaries", "Turn long notes into short drafts for staff to check and approve."],
      ["Patient intake forms", "Collect and organise details before the visit begins."],
    ],
  },
  {
    title: "Logistics",
    ideas: [
      ["Delivery time prediction", "Estimate arrivals from past routes and current conditions."],
      ["Demand forecasting", "Plan stock and drivers ahead of busy periods."],
      ["Paperwork automation", "Read waybills and delivery notes straight into your system."],
    ],
  },
  {
    title: "Education",
    ideas: [
      ["Course study assistant", "Answer student questions using your own course material."],
      ["Quiz generation", "Draft practice questions from lessons for teachers to review."],
      ["Adaptive learning paths", "Suggest the next lesson based on how each student is doing."],
    ],
  },
  {
    title: "Real Estate",
    ideas: [
      ["Property matching", "Match buyers to listings from a simple description of their needs."],
      ["Listing writer", "Draft clear property descriptions from photos and basic details."],
      ["Enquiry assistant", "Answer common questions and book viewings automatically."],
    ],
  },
  {
    title: "Enterprise",
    ideas: [
      ["Company knowledge search", "Let staff ask questions and get answers from internal documents."],
      ["Conversational dashboards", "Ask for a number or a chart instead of building a report."],
      ["Workflow automation", "Route approvals, emails and data entry without manual steps."],
    ],
  },
  {
    title: "Startups",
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
    <section id="industries" className="ff-section ff-field-blue">
      <div className="ff-wrap">
        <StretchHeading>AI for your<br />industry</StretchHeading>
        <div className="mt-12 md:mt-20 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-10 lg:gap-20">
          <div role="tablist" aria-label="Industries" aria-orientation="vertical" onKeyDown={onKeyDown} className="ff-tabs">
            {industries.map(({ title }, i) => (
              <button
                key={title}
                ref={(el) => { tabs.current[i] = el; }}
                type="button"
                role="tab"
                id={`industry-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`industry-panel-${i}`}
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
              >
                {title}
              </button>
            ))}
          </div>
          <div className="lg:min-h-[30rem]">
            {industries.map(({ title, ideas }, i) => (
              <div key={title} role="tabpanel" id={`industry-panel-${i}`} aria-labelledby={`industry-tab-${i}`} hidden={i !== active}>
                <ul className="ff-ideas">
                  {ideas.map(([name, text]) => (
                    <li key={name}>
                      <h3 className="ff-title">{name}</h3>
                      <p className="mt-2 text-lg max-w-lg">{text}</p>
                    </li>
                  ))}
                </ul>
                <a href="#contact" onClick={() => discuss(title, ideas)} className="ff-btn ff-btn-white mt-10">
                  Discuss these ideas
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
