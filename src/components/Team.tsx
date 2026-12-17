import StretchHeading from './StretchHeading';
import Hassnain from '@/assets/optimized/syed-hassnain-360.webp';
import HassnainLarge from '@/assets/optimized/syed-hassnain-720.webp';
import Hussain from '@/assets/optimized/syed-hussain-iqrar-360.webp';
import HussainLarge from '@/assets/optimized/syed-hussain-iqrar-720.webp';
import Raza from '@/assets/optimized/raza-haider-360.webp';
import RazaLarge from '@/assets/optimized/raza-haider-720.webp';
import Armughan from '@/assets/optimized/armughan-javed-360.webp';
import ArmughanLarge from '@/assets/optimized/armughan-javed-720.webp';

const teamMembers = [
  {
    name: "Syed Hassnain",
    designation: "CTO - Lead Developer",
    image: Hassnain,
    imageLarge: HassnainLarge,
    imagePosition: "top",
    linkedin: "https://www.linkedin.com/in/syed-hassnain/"
  },
  {
    name: "Armughan Javed",
    designation: "CEO - Principal AI Engineer",
    image: Armughan,
    imageLarge: ArmughanLarge,
    imagePosition: "top",
    linkedin: "https://www.linkedin.com/in/m-armughan-javed-9674b81b6/"
  },
  {
    name: "Raza Haider",
    designation: "Senior Software Engineer",
    image: Raza,
    imageLarge: RazaLarge,
    linkedin: "https://www.linkedin.com/in/razah1214/"
  },
  {
    name: "Syed Hussain Iqrar",
    designation: "Senior Software Engineer",
    image: Hussain,
    imageLarge: HussainLarge,
    imagePosition: "top",
    linkedin: "https://www.linkedin.com/in/syed-hussain-iqrar-71388b236/"
  },
];

const Team = () => (
  <section id="team" className="ff-section ff-field-fog">
    <div className="ff-wrap">
      <StretchHeading>The team</StretchHeading>
      <ul className="ff-team mt-12 md:mt-20">
        {teamMembers.map((m) => (
          <li key={m.name}>
            <a href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name}, ${m.designation}, on LinkedIn`}>
              <div className="ff-portrait">
                <img
                  src={m.image}
                  srcSet={`${m.image} 360w, ${m.imageLarge} 720w`}
                  sizes="(min-width: 1024px) 34vw, 50vw"
                  loading="lazy"
                  decoding="async"
                  alt={`${m.name}, ${m.designation} at FusionFronts`}
                  style={{ objectPosition: m.imagePosition ?? 'center' }}
                />
              </div>
              <h3>{m.name}</h3>
              <p>{m.designation}</p>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default Team;
