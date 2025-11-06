import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Globe2, Home, Cpu, Truck, Users, Target, Shield, Lightbulb, Heart } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const divisions = [
    {
      icon: Globe2,
      title: "Import & Export",
      description: "Trade in metals, construction materials, raw goods, and lifestyle products. Global shipping and compliance handled by our logistics network.",
      emoji: "🌍",
    },
    {
      icon: Cpu,
      title: "IT & Artificial Intelligence",
      description: "Custom software, web, and app development. AI automation for business efficiency.",
      emoji: "💻",
    },
    {
      icon: Truck,
      title: "Logistics & Supply Chain",
      description: "Domestic and international shipping solutions. Smart tracking, warehouse management, and partner logistics setup.",
      emoji: "🚚",
    },
    {
      icon: Home,
      title: "Interior Design & E-commerce",
      description: "Modern interior design solutions and e-commerce marketplace. Platform for furniture, décor, and teakwood products.",
      emoji: "🏠",
    },
  ];

  const values = [
    {
      icon: Target,
      title: "Multi-domain expertise",
      description: "Expertise across multiple industries",
    },
    {
      icon: Shield,
      title: "100% transparent partnership model",
      description: "Clear profit-sharing structure",
    },
    {
      icon: Cpu,
      title: "AI-driven operations",
      description: "Technology-powered efficiency",
    },
    {
      icon: Globe2,
      title: "Global presence in 6+ countries",
      description: "International reach and network",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Vedanco - Empowering Global Growth Across Industries"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/80" />
        </div>
        
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <h1 className="mb-8 leading-tight text-primary">
              Empowering Global Growth Across Industries — Import, IT, Logistics, Interiors & Beyond
            </h1>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="xl" variant="hero">
                <Link to="/services">Explore Vedanco</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Short Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Vedanco is a multi-domain Indian enterprise driving innovation across import-export, interior design, IT & AI, logistics, and e-commerce. We work with visionary partners across India and globally to create value, scale, and sustainability.
            </p>
          </div>
        </div>
      </section>

      {/* Our Divisions */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Divisions</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {divisions.map((division, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-lg transition-all duration-300 animate-slide-up border-2 hover:border-primary/50"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8">
                  <div className="text-5xl mb-4">{division.emoji}</div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {division.title}
                  </h3>
                  <p className="text-muted-foreground">{division.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Vedanco */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Why Choose Vedanco</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-all duration-300 animate-slide-up border-2 hover:border-primary/30"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-sm text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0 overflow-hidden relative">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.2),transparent)]" />
            </div>
            <CardContent className="p-12 md:p-16 text-center relative z-10">
              <Users className="w-16 h-16 mx-auto mb-6 text-primary-foreground" />
              <h2 className="mb-6 text-primary-foreground">Partner With Us</h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Start Your Business With Vedanco
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="xl" variant="secondary" className="shadow-lg">
                  <Link to="/collaboration">Apply as Partner</Link>
                </Button>
                <Button asChild size="xl" variant="outline" className="bg-background/10 hover:bg-background/20 border-primary-foreground/30 text-primary-foreground hover:text-primary-foreground">
                  <Link to="/about">Learn More About Us</Link>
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

export default Index;
