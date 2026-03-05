import { Link } from "wouter";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-navy text-white pt-16 pb-8 border-t-4 border-primary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-serif font-bold text-2xl">BME Ltd.</h2>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              The Apex Body of Non-Ferrous Metals Trade & Industry Since 1933. A legacy of excellence powering the nation's economy.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/president" className="hover:text-white transition-colors">President's Message</Link></li>
              <li><Link href="/directors" className="hover:text-white transition-colors">Board of Directors</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">Products & Services</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-primary">Resources</h3>
            <ul className="space-y-2 text-sm text-white/80">
              <li><Link href="/knowledge" className="hover:text-white transition-colors">Knowledge Hub</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Market Intelligence</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Charitable Trust</Link></li>
              <li><Link href="#" className="hover:text-white transition-colors">Dhaturatna Award</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4 text-primary">Contact</h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <span>123 Metal Exchange Building,<br />Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>+91 22 1234 5678</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <span>info@bme-ltd.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-white/50">
          <p>&copy; {new Date().getFullYear()} Bombay Metal Exchange Ltd. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
