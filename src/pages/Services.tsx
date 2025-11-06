import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Globe2, Home, Cpu, Truck, Users, CheckCircle2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Services = () => {
  const divisions = [
    {
      icon: Globe2,
      emoji: "🌍",
      title: "Import & Export Division",
      description:
        "Trade in metals, construction materials, raw goods, and lifestyle products. Global shipping and compliance handled by our logistics network.",
      features: [
        "Metal & raw material trading",
        "Construction materials supply",
        "Lifestyle product sourcing",
        "Global compliance management",
      ],
    },
    {
      icon: Cpu,
      emoji: "💻",
      title: "IT & AI Solutions",
      description:
        "Custom software, web, and app development. AI automation for business efficiency.",
      features: [
        "Custom software development",
        "Web & mobile app solutions",
        "AI automation systems",
        "Business efficiency tools",
      ],
    },
    {
      icon: Truck,
      emoji: "🚚",
      title: "Logistics & Supply Chain",
      description:
        "Domestic and international shipping solutions. Smart tracking, warehouse management, and partner logistics setup.",
      features: [
        "Domestic & international shipping",
        "Smart tracking systems",
        "Warehouse management",
        "Partner logistics setup",
      ],
    },
    {
      icon: Home,
      emoji: "🏠",
      title: "Interior Design & E-commerce",
      description:
        "Modern interior design solutions and e-commerce marketplace. Platform for furniture, décor, and teakwood products.",
      features: [
        "Modern interior design",
        "E-commerce marketplace",
        "Furniture & décor platform",
        "Teakwood products",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="mb-6">Explore Our Business Divisions</h1>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-16 max-w-6xl mx-auto">
            {divisions.map((division, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 items-center animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Icon Card */}
                <div className="w-full lg:w-1/3">
                  <Card className="border-2 shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <CardContent className="p-12 text-center">
                      <div className="text-6xl mb-6">{division.emoji}</div>
                      <division.icon className="w-16 h-16 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                      <h3 className="text-2xl font-bold text-primary">{division.title}</h3>
                    </CardContent>
                  </Card>
                </div>

                {/* Content */}
                <div className="w-full lg:w-2/3 space-y-6">
                  <div>
                    <h2 className="mb-4">{division.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">{division.description}</p>
                  </div>

                  <div className="space-y-3">
                    {division.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0 shadow-xl">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="mb-6 text-primary-foreground">Ready to Partner With Us?</h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Join our growing ecosystem and own your domain with up to 30% ownership
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="xl" variant="secondary" className="shadow-lg">
                  <Link to="/collaboration">Apply as Partner</Link>
                </Button>
                <Button asChild size="xl" variant="outline" className="bg-background/10 hover:bg-background/20 border-primary-foreground/30 text-primary-foreground hover:text-primary-foreground">
                  <Link to="/contact">Contact Us</Link>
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

export default Services;
