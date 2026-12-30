import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Menu, X, Sparkles } from "lucide-react";

const navLinks = [
  { label: "Solutions", href: "#services" },
  { label: "Features", href: "#features" },
  { label: "Customers", href: "#results" },
  { label: "Pricing", href: "#pricing" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/80 backdrop-blur-xl border-b border-black/[0.06] shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-zinc-950">
          <div className="w-7 h-7 rounded-lg bg-zinc-950 flex items-center justify-center text-white shadow-md">
            <Sparkles size={16} className="text-orange-500 fill-orange-500/30" />
          </div>
          <span className="font-extrabold tracking-wider text-lg">NERROXA</span>
        </a>

        {/* Center Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors tracking-wide"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Right CTA Actions */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="#signin"
            className="text-xs font-medium text-zinc-600 hover:text-zinc-950 transition-colors"
          >
            Sign in
          </a>
          <a
            href="#cta"
            className="px-5 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-semibold hover:bg-zinc-800 transition-all shadow-md hover:shadow-lg active:scale-95"
          >
            Let's Start
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-zinc-900 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white/95 backdrop-blur-2xl border-b border-black/[0.06] px-6 py-6 space-y-4 shadow-xl"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-sm font-medium text-zinc-700 hover:text-zinc-950"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 border-t border-zinc-100 flex flex-col gap-3">
            <a
              href="#signin"
              onClick={() => setMobileOpen(false)}
              className="text-center text-sm font-medium text-zinc-600 py-2"
            >
              Sign in
            </a>
            <a
              href="#cta"
              onClick={() => setMobileOpen(false)}
              className="block w-full py-3 rounded-full bg-zinc-950 text-white text-sm font-semibold text-center shadow-md"
            >
              Let's Start
            </a>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
