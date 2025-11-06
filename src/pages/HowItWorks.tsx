import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { MessageSquare, PackageCheck, CreditCard, Ship, RefreshCcw } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const HowItWorks = () => {
  const steps = [
    {
      icon: MessageSquare,
      title: "Inquiry & Consultation",
      description:
        "Reach out to us with your product requirements. We'll discuss your needs, target markets, and specific preferences to recommend the best products from our catalog.",
      step: "01",
    },
    {
      icon: PackageCheck,
      title: "Sample Approval",
      description:
        "We'll send you product samples for quality verification. Test them thoroughly to ensure they meet your standards and customer expectations.",
      step: "02",
    },
    {
      icon: CreditCard,
      title: "Order & Payment",
      description:
        "Once samples are approved, place your order with flexible payment terms. We support various payment methods including Letter of Credit, wire transfers, and more.",
      step: "03",
    },
    {
      icon: Ship,
      title: "Shipping & Delivery",
      description:
        "Your order is carefully packaged and shipped with full documentation. We handle all export formalities and provide tracking information for your shipment.",
      step: "04",
    },
    {
      icon: RefreshCcw,
      title: "Repeat Orders",
      description:
        "Once you're satisfied with the quality and service, subsequent orders become even smoother. We maintain consistent quality and reliable delivery schedules.",
      step: "05",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="mb-6">How It Works</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Simple, transparent process from inquiry to delivery - your journey to premium Indian products
            </p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <Card className="border-2 hover:shadow-lg transition-all duration-300 group">
                    <CardContent className="p-8 md:p-10">
                      <div className="flex flex-col md:flex-row gap-6 items-start">
                        {/* Step Number */}
                        <div className="flex-shrink-0">
                          <div className="text-6xl md:text-7xl font-bold text-primary/10 group-hover:text-primary/20 transition-colors">
                            {step.step}
                          </div>
                        </div>

                        {/* Icon & Content */}
                        <div className="flex-1 space-y-4">
                          <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-14 h-14 rounded-full bg-primary/10 group-hover:bg-primary/20 flex items-center justify-center transition-colors">
                              <step.icon className="w-7 h-7 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                                {step.title}
                              </h3>
                              <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="flex justify-center my-4">
                      <div className="w-0.5 h-8 bg-gradient-to-b from-primary/50 to-primary/20" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="border-2 shadow-lg">
              <CardContent className="p-8 md:p-12">
                <h2 className="mb-6 text-center">Export Documentation & Support</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    We handle all export documentation including certificates of origin, phytosanitary certificates,
                    quality certifications, and customs documentation. Our experienced team ensures smooth clearance at
                    both ends.
                  </p>
                  <p>
                    For first-time importers, we provide guidance on import regulations, tariff classifications, and
                    documentation requirements specific to your country. We're committed to making international trade
                    as simple as possible.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-r from-primary to-secondary text-primary-foreground border-0 shadow-xl">
            <CardContent className="p-12 md:p-16 text-center">
              <h2 className="mb-6 text-primary-foreground">Ready to Start?</h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Get in touch with us today and begin your journey to sourcing premium Indian products
              </p>
              <Button asChild size="xl" variant="secondary" className="shadow-lg">
                <Link to="/contact">Contact Us Now</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HowItWorks;
