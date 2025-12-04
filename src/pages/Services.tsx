import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Globe2,Home, Cpu, Truck, Users, CheckCircle2, Laptop, Megaphone, Plane, PlaneTakeoff, Stamp, IdCard, House,
  Building, Wallet, Coins, Banknote, Bot, Ship, BarChart3, Presentation, LineChart, HeartHandshake, HandHelping, TreeDeciduous } from "lucide-react";

const Services = () => {
  const divisions = [
    {
      icon: Laptop,
      title: "Vedanco IT & Software Solutions",
      description:
        "Providing seamless travel solutions with curated tour packages, comfortable transportation, and personalized travel planning. We ensure safe, enjoyable, and hassle-free journeys for individuals and groups.",
      features: [
        "Domestic & international tour packages",
        "Flight, hotel & travel bookings",
        "Customized itinerary planning",
        "Group tours & corporate travel",
        "24/7 travel assistance & support"
      ],
    },
    {
      icon: Megaphone,
      title: "Vedanco Marketing & Influencer Hub",
      description:
        "Connecting brands with the right audience through strategic marketing, creative campaigns, and powerful influencer partnerships. We help businesses grow their visibility, engagement, and digital impact.",
      features: [
        "Brand marketing & growth strategy",
        "Influencer collaboration & campaign management",
        "Social media marketing & content planning",
        "Digital advertising & audience targeting",
        "Performance tracking & analytics",
      ],
    },
    {
      icon: Plane,
      title: "Vedanco Tours & Travels",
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
      icon: PlaneTakeoff,
      title: "Vedanco Air",
      description:
        "Delivering fast, efficient, and secure air logistics solutions for businesses and individuals. We ensure reliable cargo movement, premium courier services, and seamless air travel support through our trusted aviation network.",
      features: [
        "Domestic & international air cargo services",
        "Express courier & priority shipment",
        "Aviation logistics & handling support",
        "Safe, fast & secure air transportation",
        "nd-to-end tracking & delivery management"
      ],
    },
    {
      icon: IdCard,
      title: "Vedanco Visa Consulting",
      description:
        "Providing expert guidance for hassle-free visa processing, documentation, and travel approvals. We help individuals and businesses navigate global immigration requirements with clarity and confidence.",
      features: [
        "Tourist, student & work visa assistance",
        "Complete documentation & application support",
        "Interview preparation & guidance",
        "Business & corporate visa solutions",
        "Up-to-date compliance & immigration advisory",
      ],
    },
    {
      icon: Building,
      title: "Vedanco Interior & Architecture",
      description:
        "Modern, functional ane aesthetic designs sathe residential ane commercial spaces ne transform kariye chhiye. Planning thi lai ne execution sudhi, ame complete design solutions aapiye chhiye.",
      features: [
        "Interior design & space planning",
        "Residential & commercial architecture",
        "3D visualization & concept design",
        "Modular furniture & custom fittings",
        "Project management & on-site supervision",
      ],
    },
    {
      icon: Wallet,
      title: "Vedanco Finance & Lending",
      description:
        "Providing trusted financial solutions, easy lending options, ane secure money management services. Ame individuals ane businesses ne smart, transparent ane growth-focused financial support aapiye chhiye.",
      features: [
        "Personal & business loan solutions",
        "Financial planning & advisory",
        "Credit evaluation & documentation",
        "Investment guidance & wealth management",
        "Fast processing & transparent approval system",
      ],
    },
    {
      icon: House,
      title: "Vedanco Realty",
      description:
        "Delivering trusted real estate solutions with transparent deals, premium properties, ane end-to-end guidance. Ame residential, commercial ane investment properties ma clients ne safe, smooth ane profitable experience aapiye chhiye.",
      features: [
        "Residential & commercial property sales",
        "Property buying, selling & leasing support",
        "Real estate investment consulting",
        "Project development & site evaluation",
        "Legal documentation & transparent guidance",
      ],
    },
    {
      icon: Bot,
      title: "Vedanco AI Automation",
      description:
        "Transforming business operations with smart AI-driven automation solutions. Ame repetitive tasks, workflows ane decision-making processes ne automate kari productivity, accuracy ane speed badhariye chhiye.",
      features: [
        "Business process automation (BPA)",
        "AI chatbots & virtual assistants",
        "Workflow optimization & auto-systems",
        "Data analysis & intelligent reporting",
        "Custom AI tools for business growth",
      ],
    },
    {
      icon: Ship,
      title: "Vedanco Shipping & Export (Upcoming)",
      description:
        "Expanding into global shipping and export services with reliable logistics, quality packaging, ane transparent documentation. Jaldi j, ame businesses ne international markets sudhi surakshit ane timely delivery support aapi-shu.",
      features: [
        "International shipping & freight support",
        "Export documentation & compliance",
        "Secure packaging & cargo handling",
        "Global trade assistance (upcoming)",
        "End-to-end logistics solutions (coming soon)",
      ],
    },
    {
      icon: LineChart,
      title: "Vedanco Business Consulting",
      description:
        "Modern interior design solutions and e-commerce marketplace. Platform for furniture, décor, and teakwood products.",
      features: [
        "Modern interior design",
        "E-commerce marketplace",
        "Furniture & décor platform",
        "Teakwood products",
      ],
    },
    {
      icon: Truck,
      title: "Vedanco Logistics",
      description:
        "Delivering reliable, efficient, and end-to-end logistics solutions for the smooth movement of goods across regions. We provide fast, safe, and transparent services across transportation, warehousing, and supply chain management.",
      features: [
        "Domestic and international cargo movement",
        "Transport, delivery, and fleet management",
        "Warehousing and inventory handling",
        "Supply chain planning and coordination",
        "Real-time tracking and secure delivery",
      ],
    },
    {
      icon: TreeDeciduous,
      emoji: "",
      title: "Vedanco Foundation",
      description:
        "Committed to social impact, community development, and human welfare initiatives. Vedanco Foundation works towards creating positive change through education, healthcare, and empowerment programs for a sustainable future.",
      features: [
        "Education support & skill development programs",
        "Healthcare camps & medical assistance",
        "Women & youth empowerment initiatives",
        "Community welfare & social awareness drives",
        "Sustainable development & charitable activities",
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
