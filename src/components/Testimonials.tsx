import { Card, CardContent, CardDescription, CardHeader } from "./ui/card";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Zahid Ali",
      company: "Islam 360",
      role: "Founder & CEO",
      content:
        "The team at FusionFronts transformed our outdated platform into a cutting-edge application. Their technical expertise and creative approach made all the difference.",
      rating: 5,
    },
    {
      name: "Syed Hammas Bukhari",
      company: "BinaryNext Inc.",
      role: "CEO",
      content:
        "FusionFronts delivered exactly what we needed - a modern, responsive website that perfectly represents our brand.",
      rating: 5,
    },
    {
      name: "Umair Ahmad",
      company: "WeCreative Agency",
      role: "Manager",
      content:
        "Highly Recommended.",
      rating: 5,
    },
    {
      name: "David Smith",
      company: "E-commerce Plus",
      role: "Founder",
      content:
        "Our marketplace platform has been a huge success thanks to FusionFronts. The user experience they designed is intuitive and the functionality is flawless.",
      rating: 5,
    },
  ];

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }, (_, index) => (
      <Star key={index} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
    ));
  };

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Client{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Testimonials
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say
            about working with FusionFronts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-large group relative"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="relative">
                <Quote className="absolute top-0 right-0 h-8 w-8 text-primary/20" />
                <div className="flex items-center gap-3 mb-4">
                  <div
                    aria-hidden
                    className="w-12 h-12 shrink-0 rounded-full flex items-center justify-center font-semibold bg-primary/20 text-primary border border-primary/30"
                  >
                    {testimonial.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </p>
                    <p className="text-sm text-primary font-medium">
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4" role="img" aria-label={`${testimonial.rating} out of 5 stars`}>
                  {renderStars(testimonial.rating)}
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground italic leading-relaxed">
                  "{testimonial.content}"
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">100%</div>
              <div className="text-muted-foreground">Client Satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">15+</div>
              <div className="text-muted-foreground">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">5★</div>
              <div className="text-muted-foreground">Average Rating</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-muted-foreground">Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
