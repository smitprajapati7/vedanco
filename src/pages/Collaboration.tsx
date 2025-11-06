import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Users, TrendingUp, Award, Shield, Handshake, Target } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Collaboration = () => {
  const benefits = [
    {
      icon: TrendingUp,
      title: "Up to 30% Ownership",
      description: "Own a significant stake in your domain with transparent profit sharing",
    },
    {
      icon: Shield,
      title: "Brand & Platform",
      description: "Leverage Vedanco's established brand and infrastructure",
    },
    {
      icon: Target,
      title: "Global Support",
      description: "Access to international markets and client acquisition resources",
    },
    {
      icon: Handshake,
      title: "True Partnership",
      description: "No fixed salaries, only performance-based shared success",
    },
  ];

  const requirements = [
    "Skill & Expertise",
    "Network & Connections",
    "Execution Power",
    "Entrepreneurial Mindset",
  ];

  const weProvide = [
    "Brand & Reputation",
    "Platform & Infrastructure",
    "Global Support & Resources",
    "Marketing & Client Acquisition",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <Users className="w-16 h-16 mx-auto mb-6 text-primary" />
            <h1 className="mb-6">Join Vedanco — Partner in Growth</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              We invite passionate entrepreneurs and professionals to join as partners in different divisions.
            </p>
            <div className="bg-card/50 backdrop-blur-sm border-2 border-primary/30 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-primary mb-4">Partnership Terms</h3>
              <div className="space-y-3 text-left">
                <p className="text-muted-foreground">
                  • <span className="font-medium">No fixed salary</span> — only percentage and commission-based model
                </p>
                <p className="text-muted-foreground">
                  • <span className="font-medium">Profit-sharing: 30%</span> for division partners, based on results
                </p>
                <p className="text-muted-foreground">
                  • Each partner leads one <span className="font-medium">state or business domain</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="mb-4">Partnership Benefits</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What you gain as a Vedanco partner
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="text-center p-6 hover:shadow-lg transition-all duration-300 animate-slide-up border-2 hover:border-primary/30"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What You Bring vs What We Provide */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* You Bring */}
            <Card className="border-2 hover:shadow-lg transition-all duration-300 animate-slide-up">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold">You Bring</h3>
                </div>
                <div className="space-y-3">
                  {requirements.map((req, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-accent/5 hover:bg-accent/10 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      <span className="text-muted-foreground">{req}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* We Provide */}
            <Card className="border-2 hover:shadow-lg transition-all duration-300 animate-slide-up" style={{ animationDelay: "100ms" }}>
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">We Provide</h3>
                </div>
                <div className="space-y-3">
                  {weProvide.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 shadow-lg animate-slide-up">
              <CardContent className="p-8 md:p-12">
                <h2 className="mb-6 text-center">The Partnership Model</h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    At Vedanco, we believe ownership drives excellence. That's why every domain head at Vedanco is a partner, not an employee.
                  </p>
                  <p>
                    As a partner, you'll have the freedom to lead your domain with full autonomy while benefiting from the collective strength of the Vedanco ecosystem. You'll receive up to 30% ownership in your domain, with transparent profit-sharing agreements.
                  </p>
                  <p>
                    Whether you're an expert in exports, interiors, technology, logistics, or any other field, if you have the vision and drive to build something meaningful, Vedanco provides the platform and support to make it happen.
                  </p>
                  <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-lg mt-8">
                    <p className="font-semibold text-foreground mb-2">Ready to Build Your Future?</p>
                    <p className="text-sm">
                      Apply now to become a Vedanco partner and start building your own domain with the backing of a trusted global enterprise.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0 shadow-xl">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="mb-6 text-primary-foreground">Become a Vedanco Partner</h2>
              <p className="text-lg md:text-xl mb-4 max-w-2xl mx-auto opacity-90">
                Apply now and start leading your own domain
              </p>
              <p className="text-base mb-8 max-w-xl mx-auto opacity-80">
                Fill out the application form with your Name, Domain interest, Experience, and Location
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="xl" variant="secondary" className="shadow-lg">
                  <Link to="/contact">Apply Now</Link>
                </Button>
                <Button asChild size="xl" variant="outline" className="bg-background/10 hover:bg-background/20 border-primary-foreground/30 text-primary-foreground hover:text-primary-foreground">
                  <Link to="/services">Explore Divisions</Link>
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

export default Collaboration;
