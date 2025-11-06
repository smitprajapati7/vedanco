import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { CheckCircle2 } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import categoryHandmade from "@/assets/category-handmade.jpg";
import categoryOrganic from "@/assets/category-organic.jpg";
import categoryAyurvedic from "@/assets/category-ayurvedic.jpg";
import categorySpices from "@/assets/category-spices.jpg";

const Products = () => {
  const products = [
    {
      title: "Handmade & Khadi",
      description:
        "Authentic Indian handwoven textiles and traditional Khadi fabric products. Each piece represents centuries of craftsmanship and sustainable manufacturing practices.",
      image: categoryHandmade,
      features: [
        "100% handwoven cotton and silk",
        "Traditional dyeing techniques",
        "Sustainable and eco-friendly",
        "Export-ready quality packaging",
      ],
    },
    {
      title: "Organic Honey & Ghee",
      description:
        "Pure, raw honey sourced from pristine forests and traditional desi ghee made from organic milk. Certified organic and free from any additives or processing.",
      image: categoryOrganic,
      features: [
        "100% pure and organic certified",
        "No additives or preservatives",
        "Traditional production methods",
        "Lab-tested for quality",
      ],
    },
    {
      title: "Ayurvedic & Wellness",
      description:
        "Ancient Ayurvedic formulations and wellness products made from pure herbs and natural ingredients. Time-tested recipes for modern health needs.",
      image: categoryAyurvedic,
      features: [
        "Traditional Ayurvedic recipes",
        "Pure herbal ingredients",
        "GMP certified manufacturing",
        "Clinical quality standards",
      ],
    },
    {
      title: "Pickles & Spices",
      description:
        "Authentic Indian pickles and premium spices, prepared using traditional recipes and the finest ingredients. Bold flavors that capture the essence of Indian cuisine.",
      image: categorySpices,
      features: [
        "Traditional recipes",
        "Premium quality spices",
        "No artificial flavors",
        "Long shelf life for export",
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
            <h1 className="mb-6">Our Products</h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
              Premium Indian handmade and organic products, carefully curated for international markets
            </p>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {products.map((product, index) => (
              <div
                key={index}
                className={`flex flex-col ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                } gap-8 items-center animate-slide-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <Card className="overflow-hidden border-2 shadow-lg hover:shadow-xl transition-all duration-300 group">
                    <div className="aspect-[4/3] overflow-hidden">
                      <img
                        src={product.image}
                        alt={`${product.title} - ${product.description.slice(0, 100)}`}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  </Card>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2 space-y-6">
                  <div>
                    <h2 className="mb-4">{product.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">{product.description}</p>
                  </div>

                  <div className="space-y-3">
                    {product.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Button asChild size="lg" variant="default">
                      <Link to="/contact">Inquire About This Category</Link>
                    </Button>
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
              <h2 className="mb-6 text-primary-foreground">Download Our Complete Catalog</h2>
              <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Get detailed information about all our products, pricing, MOQ, and export specifications
              </p>
              <Button asChild size="xl" variant="secondary" className="shadow-lg">
                <Link to="/contact">Request Catalog</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Products;
