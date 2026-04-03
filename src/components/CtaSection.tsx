import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CtaSection = () => (
  <section id="cta" className="section-padding relative">
    <div className="gradient-orb w-[600px] h-[600px] bg-glow-primary top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow" />
    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="glass-card p-12 md:p-20 text-center glow-border max-w-3xl mx-auto"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4 text-foreground">
          Ready to <span className="glow-text">Automate</span> Your Business?
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Schedule a free strategy call and discover how AI can transform your operations.
        </p>
        <a
          href="#"
          className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold hover:brightness-110 transition-all shadow-[0_0_50px_-10px_hsl(var(--primary)/0.6)]"
        >
          Book Free Strategy Call
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </div>
  </section>
);

export default CtaSection;
