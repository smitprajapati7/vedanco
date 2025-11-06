import { Shield, Lightbulb, Users, Globe2, MapPin, TrendingUp } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const About = () => {
  const certifications = [
    "FSSAI Certified",
    "Organic Certified",
    "ISO Certified",
    "Export Approved",
  ];

  const countries = [
    "United States",
    "United Kingdom",
    "Canada",
    "Australia",
    "United Arab Emirates",
    "Singapore",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="mb-6">A Multi-Domain Vision with One Purpose — Growth</h1>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 shadow-lg animate-slide-up">
              <CardContent className="p-8 md:p-12">
                <h2 className="mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    Vedanco was founded with a bold vision — to connect industries, technologies, and opportunities. We operate in multiple verticals, including import-export, logistics, IT, AI, and interior product e-commerce.
                  </p>
                  <p>
                    Our mission is to create an ecosystem where innovation meets execution — helping partners scale globally while maintaining sustainable profits.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Core Values</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="border-2 hover:shadow-lg transition-all duration-300 animate-slide-up text-center p-6">
              <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Integrity</h3>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-all duration-300 animate-slide-up text-center p-6" style={{ animationDelay: "100ms" }}>
              <Lightbulb className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Innovation</h3>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-all duration-300 animate-slide-up text-center p-6" style={{ animationDelay: "200ms" }}>
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Collaboration</h3>
            </Card>

            <Card className="border-2 hover:shadow-lg transition-all duration-300 animate-slide-up text-center p-6" style={{ animationDelay: "300ms" }}>
              <Globe2 className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-lg font-bold mb-2">Global Vision</h3>
            </Card>
          </div>
        </div>
      </section>

      {/* Future Vision */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 shadow-lg animate-slide-up bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardContent className="p-8 md:p-12 text-center">
                <TrendingUp className="w-16 h-16 text-primary mx-auto mb-6" />
                <h2 className="mb-6">Future Vision (2030)</h2>
                <p className="text-xl md:text-2xl text-muted-foreground font-semibold mb-4">
                  To become a ₹3000 Cr global group
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  By empowering 100+ partner-led divisions across India and the world
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
