import { Linkedin, Twitter, Instagram, Sparkles } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-zinc-100 bg-white py-16">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-4 gap-10 mb-12">
        <div className="space-y-3">
          <a href="#" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-zinc-950">
            <div className="w-7 h-7 rounded-lg bg-zinc-950 flex items-center justify-center text-white shadow-md">
              <Sparkles size={16} className="text-orange-500 fill-orange-500/30" />
            </div>
            <span className="font-extrabold tracking-wider text-lg">NERROXA</span>
          </a>
          <p className="text-xs text-zinc-500 leading-relaxed max-w-xs">
            Empower your business with AI agents that automate work, optimize workflows, and deliver smarter outcomes.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-950 mb-4">Company</h4>
          <ul className="space-y-2.5 text-xs text-zinc-500">
            <li><a href="#services" className="hover:text-zinc-950 transition-colors">Solutions</a></li>
            <li><a href="#features" className="hover:text-zinc-950 transition-colors">Features</a></li>
            <li><a href="#pricing" className="hover:text-zinc-950 transition-colors">Pricing</a></li>
            <li><a href="#results" className="hover:text-zinc-950 transition-colors">Customers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-950 mb-4">Resources</h4>
          <ul className="space-y-2.5 text-xs text-zinc-500">
            <li><a href="#faq" className="hover:text-zinc-950 transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-zinc-950 transition-colors">Documentation</a></li>
            <li><a href="#" className="hover:text-zinc-950 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-zinc-950 transition-colors">Terms of Service</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-950 mb-4">Connect</h4>
          <div className="flex gap-2.5">
            <a href="#" className="w-9 h-9 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200 transition-colors">
              <Twitter size={15} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200 transition-colors">
              <Linkedin size={15} />
            </a>
            <a href="#" className="w-9 h-9 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 hover:text-zinc-950 hover:bg-zinc-200 transition-colors">
              <Instagram size={15} />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-zinc-100 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-400 gap-4">
        <p>© 2026 NeurroxAI Inc. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-zinc-600">Privacy</a>
          <a href="#" className="hover:text-zinc-600">Terms</a>
          <a href="#" className="hover:text-zinc-600">Security</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
