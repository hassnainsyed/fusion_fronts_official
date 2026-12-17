import Hassnain from '@/assets/optimized/syed-hassnain-360.webp';
import HassnainLarge from '@/assets/optimized/syed-hassnain-720.webp';
import Hussain from '@/assets/optimized/syed-hussain-iqrar-360.webp';
import HussainLarge from '@/assets/optimized/syed-hussain-iqrar-720.webp';
import Raza from '@/assets/optimized/raza-haider-360.webp';
import RazaLarge from '@/assets/optimized/raza-haider-720.webp';
import Armughan from '@/assets/optimized/armughan-javed-360.webp';
import ArmughanLarge from '@/assets/optimized/armughan-javed-720.webp';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: "Syed Hassnain",
      designation: "CTO - Lead Developer",
      image: Hassnain,
      imageLarge: HassnainLarge,
      imagePosition: "top",
      zoom: 1.16,
      linkedin: "https://www.linkedin.com/in/syed-hassnain/"
    },
    {
      id: 2,
      name: "Armughan Javed",
      designation: "CEO - Principal AI Engineer",
      image: Armughan,
      imageLarge: ArmughanLarge,
      imagePosition: "top",
      linkedin: "https://www.linkedin.com/in/m-armughan-javed-9674b81b6/"
    },
    {
      id: 3,
      name: "Raza Haider",
      designation: "Senior Software Engineer",
      image: Raza,
      imageLarge: RazaLarge,
      linkedin: "https://www.linkedin.com/in/razah1214/"
    },
    {
      id: 4,
      name: "Syed Hussain Iqrar",
      designation: "Senior Software Engineer",
      image: Hussain,
      imageLarge: HussainLarge,
      imagePosition: "top",
      linkedin: "https://www.linkedin.com/in/syed-hussain-iqrar-71388b236/"
    },
  ];

  return (
    <section id="team" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Meet Our <span className="bg-gradient-primary bg-clip-text text-transparent">Team</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            The passionate minds behind our innovative solutions. Meet the experts who turn your ideas into reality.
          </p>
        </div>

        <ul className="ff-team">
          {teamMembers.map((member) => (
            <li key={member.id}>
              <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name}, ${member.designation}, on LinkedIn`}>
                <div className="ff-portrait">
                  <img
                    src={member.image}
                    srcSet={`${member.image} 360w, ${member.imageLarge} 720w`}
                    sizes="(min-width: 1024px) 34vw, 50vw"
                    loading="lazy"
                    decoding="async"
                    alt={`${member.name}, ${member.designation} at FusionFronts`}
                    style={{ objectPosition: member.imagePosition ?? "center", transform: `scale(${member.zoom ?? 1})`, transformOrigin: "50% 0" }}
                  />
                </div>
                <h3 className="mt-4 font-semibold text-lg md:text-xl">{member.name}</h3>
                <p className="mt-1 text-sm md:text-base text-muted-foreground">{member.designation}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 text-center">
          <p className="text-lg text-muted-foreground mb-8">
            Our diverse team brings together expertise from various domains to deliver exceptional results.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm border border-primary/20">
              Experienced
            </span>
            <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm border border-accent/20">
              Collaborative
            </span>
            <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm border border-primary/20">
              Innovative
            </span>
            <span className="px-4 py-2 bg-accent/10 text-accent rounded-full text-sm border border-accent/20">
              Dedicated
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Team;
