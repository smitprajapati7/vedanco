import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Heart, Users, Leaf, BookOpen, TrendingUp } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const SocialWork = () => {
  const initiatives = [
    {
      icon: Users,
      title: "Supporting Rural Entrepreneurship",
      description:
        "Supporting small-scale artisans and farmers for export growth. We help rural producers access international markets and fair prices for their products.",
    },
    {
      icon: Heart,
      title: "Women Empowerment",
      description:
        "Creating opportunities for women entrepreneurs and artisans to build sustainable livelihoods through skill development and market access.",
    },
    {
      icon: Leaf,
      title: "Environmental Sustainability",
      description:
        "Promoting eco-friendly and sustainable design materials. We prioritize green practices across all our operations and encourage sustainable manufacturing.",
    },
    {
      icon: BookOpen,
      title: "Free Mentorship",
      description:
        "Offering free mentorship for young entrepreneurs. We share our knowledge and experience to help the next generation build successful businesses.",
    },
    {
      icon: TrendingUp,
      title: "Green Logistics",
      description:
        "Promoting carbon-efficient supply chains. We're committed to reducing our environmental footprint through optimized routing and eco-friendly practices.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <Heart className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h1 className="mb-6">Building a Better Tomorrow</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              At Vedanco, social responsibility is part of our business DNA. We invest in rural entrepreneurship programs, skill development and training, and environmental sustainability and green logistics.
            </p>
          </div>
        </div>
      </section>

      {/* Our Initiatives */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Initiatives</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Building business with purpose - creating positive impact in communities
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {initiatives.map((initiative, index) => (
              <Card
                key={index}
                className="group hover:shadow-lg transition-all duration-300 animate-slide-up border-2 hover:border-primary/30"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary/20 transition-colors">
                    <initiative.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-primary transition-colors">
                    {initiative.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{initiative.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 shadow-lg animate-slide-up">
              <CardContent className="p-8 md:p-12">
                <h2 className="mb-6 text-center">Our Commitment to Society</h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    At Vedanco, we understand that business growth and social responsibility go hand in hand. As we expand our reach across multiple domains, we're committed to uplifting the communities that make our success possible.
                  </p>
                  <p>
                    Through our social initiatives, we're not just building a business — we're creating lasting positive change. From supporting rural artisans to promoting sustainable practices, every step we take is guided by our commitment to ethical business and community welfare.
                  </p>
                  <p>
                    We believe that by empowering local communities, preserving traditional crafts, and protecting our environment, we can create a more equitable and sustainable future for all.
                  </p>
                  <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-lg mt-8">
                    <p className="font-semibold text-foreground mb-2">Together, we're building business with purpose.</p>
                    <p className="text-sm">
                      Join us in our mission to create meaningful impact while building successful enterprises.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Creating Measurable Impact</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to social responsibility extends across all our operations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="border-2 text-center p-8 hover:shadow-lg transition-all duration-300 animate-slide-up">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground">Artisans Supported</p>
            </Card>
            <Card className="border-2 text-center p-8 hover:shadow-lg transition-all duration-300 animate-slide-up" style={{ animationDelay: "100ms" }}>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <p className="text-muted-foreground">Rural Communities Reached</p>
            </Card>
            <Card className="border-2 text-center p-8 hover:shadow-lg transition-all duration-300 animate-slide-up" style={{ animationDelay: "200ms" }}>
              <div className="text-4xl font-bold text-primary mb-2">30%</div>
              <p className="text-muted-foreground">Carbon Footprint Reduction</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0 shadow-xl">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="mb-6 text-primary-foreground">Join Our Mission</h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Partner with us to create business success while making a positive social impact
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="xl" variant="secondary" className="shadow-lg">
                  <Link to="/collaboration">Become a Partner</Link>
                </Button>
                <Button asChild size="xl" variant="outline" className="bg-background/10 hover:bg-background/20 border-primary-foreground/30 text-primary-foreground hover:text-primary-foreground">
                  <Link to="/contact">Get in Touch</Link>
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

export default SocialWork;
