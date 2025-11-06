import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import vedancoLogo from "@/assets/vedanco-logo.png";

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img 
              src={vedancoLogo} 
              alt="Vedanco - Swadeshi Roots, Global Reach" 
              className="h-14 w-auto"
            />
            <p className="text-sm text-muted-foreground">
              Premium Indian handmade and organic products for export worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Product Categories</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Handmade & Khadi</li>
              <li>Organic Honey & Ghee</li>
              <li>Ayurvedic & Wellness</li>
              <li>Pickles & Spices</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:info@vedanco.com"
                  className="text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  info@vedanco.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <a href="tel:+919913969874" className="text-sm text-muted-foreground hover:text-primary transition-colors">+91 99139 69874</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">Gandhinagar, Gujarat, India</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Vedanco. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
