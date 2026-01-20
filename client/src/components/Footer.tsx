import { Link } from "wouter";
import { Twitter, Linkedin, Github, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white fill-current">
                  <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
                </svg>
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-foreground">
                Flowcast
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Empowering businesses with intelligent digital solutions. Systems, not silos.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary text-sm transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary text-sm transition-colors">Services</Link></li>
              <li><Link href="/insights" className="text-muted-foreground hover:text-primary text-sm transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary text-sm transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Solutions</h4>
            <ul className="space-y-3">
              <li><Link href="/solutions#build" className="text-muted-foreground hover:text-primary text-sm transition-colors">Product Development</Link></li>
              <li><Link href="/solutions#scale" className="text-muted-foreground hover:text-primary text-sm transition-colors">Business Scaling</Link></li>
              <li><Link href="/solutions#security" className="text-muted-foreground hover:text-primary text-sm transition-colors">Cybersecurity</Link></li>
              <li><Link href="/solutions#ai" className="text-muted-foreground hover:text-primary text-sm transition-colors">AI Integration</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-foreground mb-4">Connect</h4>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Flowcast Inc.<br />All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
