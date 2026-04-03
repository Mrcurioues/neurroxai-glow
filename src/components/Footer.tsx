import { Linkedin, Twitter, Instagram } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border/30 py-12">
    <div className="container">
      <div className="grid md:grid-cols-4 gap-8 mb-8">
        <div>
          <span className="font-display text-xl font-bold">
            <span className="glow-text">Neurrox</span>
            <span className="text-foreground">AI</span>
          </span>
          <p className="text-sm text-muted-foreground mt-3">
            Intelligent AI automation for modern businesses.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3 text-foreground">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#services" className="hover:text-foreground transition-colors">Services</a></li>
            <li><a href="#pricing" className="hover:text-foreground transition-colors">Pricing</a></li>
            <li><a href="#results" className="hover:text-foreground transition-colors">Case Studies</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3 text-foreground">Resources</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><a href="#faq" className="hover:text-foreground transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
            <li><a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm mb-3 text-foreground">Connect</h4>
          <div className="flex gap-3">
            <a href="#" className="w-9 h-9 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
              <Twitter size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
              <Linkedin size={16} />
            </a>
            <a href="#" className="w-9 h-9 rounded-lg bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
              <Instagram size={16} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-border/30 pt-6 text-center text-xs text-muted-foreground">
        © 2026 NeurroxAI. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
