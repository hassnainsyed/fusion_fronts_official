import { Button } from "@/components/ui/button";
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {teamMembers.map((member) => (
            <div key={member.id} className="group relative bg-card rounded-xl p-6 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-medium">
              <div className="relative mb-6">
                <div className="w-full h-64 rounded-lg overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10">
                  <img
                    src={member.image}
                    srcSet={`${member.image} 360w, ${member.imageLarge} 720w`}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    loading="lazy"
                    decoding="async"
                    alt={`${member.name}, ${member.designation} at FusionFronts`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    style={{ objectPosition: member.imagePosition ?? "center" }}
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
              </div>

              <div className="text-center">
                <h3 className="font-semibold text-xl mb-2 group-hover:text-primary transition-colors">
                  {member.name}
                </h3>
                <p className="text-muted-foreground mb-4">
                  {member.designation}
                </p>

                <div className="flex justify-center gap-3">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-8 w-8 p-0 rounded-full hover:bg-primary/10"
                    asChild
                  >
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${member.name} on LinkedIn`}>
                      <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                      </svg>
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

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
