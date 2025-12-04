import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Package, Building2, Code, TrendingUp, Star, Quote } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Projects = () => {
  const highlights = [
    {
      icon: Package,
      title: "AI Automation",
      count: "50+",
      description: "Streamlined business processes powered by smart AI solutions for faster, efficient, and error-free operations.",
    },
    {
      icon: Building2,
      title: "Interior Projects",
      count: "150+",
      description: "Completed residential and commercial design projects",
    },
    {
      icon: Code,
      title: "IT Solutions",
      count: "80+",
      description: "Custom software and AI automation deployments",
    },
    {
      icon: TrendingUp,
      title: "Logistics Operations",
      count: "1000+",
      description: "Seamless supply chain management solutions delivered",
    },
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      company: "Global Logistics Ltd.",
      text: "Vedanco's logistics team ensures our shipments arrive on time and in perfect condition. Their coordination, tracking support, and reliability make global delivery stress-free for us.",
    },
    {
      name: "Priya Shah",
      company: "Design Studio Mumbai",
      text: "The interior design team at Vedanco transformed our commercial space beautifully. Their creativity and professionalism exceeded our expectations.",
    },
    {
      name: "Michael Chen",
      company: "TechStart Solutions",
      text: "Working with Vedanco's IT division gave us the custom software solution we needed. Their AI automation has significantly improved our efficiency.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="mb-6">Our Work Speaks for Itself</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              From startups to global traders — Vedanco builds solutions for all
            </p>
          </div>
        </div>
      </section>

      {/* Project Highlights */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Impact</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Delivering excellence across multiple domains
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {highlights.map((highlight, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-all duration-300 animate-slide-up border-2 hover:border-primary/30"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <highlight.icon className="w-8 h-8 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{highlight.count}</div>
                <h3 className="text-lg font-semibold mb-2">{highlight.title}</h3>
                <p className="text-sm text-muted-foreground">{highlight.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">What Our Clients Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building trust through quality and reliability
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-2 hover:shadow-lg transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <Quote className="w-10 h-10 text-primary/20 mb-4" />
                  <p className="text-muted-foreground mb-6 leading-relaxed italic">
                    "{testimonial.text}"
                  </p>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0 shadow-xl">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="mb-6 text-primary-foreground">Ready to Start Your Project?</h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Let's discuss how Vedanco can help bring your vision to life
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="xl" variant="secondary" className="shadow-lg">
                  <Link to="/contact">Get in Touch</Link>
                </Button>
                <Button asChild size="xl" variant="outline" className="bg-background/10 hover:bg-background/20 border-primary-foreground/30 text-primary-foreground hover:text-primary-foreground">
                  <Link to="/services">View Our Services</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;
