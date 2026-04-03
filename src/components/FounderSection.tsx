import { motion } from "framer-motion";
import { Linkedin, Twitter } from "lucide-react";

const FounderSection = () => (
  <section className="section-padding">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Meet the <span className="glow-text">Founder</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-8 md:p-12 max-w-2xl mx-auto text-center glow-border"
      >
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-glow-secondary mx-auto mb-6 flex items-center justify-center">
          <span className="font-display text-3xl font-bold text-primary-foreground">SV</span>
        </div>
        <h3 className="font-display text-2xl font-bold mb-1 text-foreground">Shivam Vishwkarma</h3>
        <p className="text-sm text-primary mb-4">Founder & CEO, NeurroxAI</p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          Shivam Vishwkarma helps businesses automate their daily operations using AI systems. He builds simple and scalable automation that saves time and increases revenue.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#" className="w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="#" className="w-10 h-10 rounded-xl bg-secondary/50 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors">
            <Twitter size={18} />
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default FounderSection;
