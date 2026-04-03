import { motion } from "framer-motion";
import { TrendingUp, Users, DollarSign, Quote } from "lucide-react";

const stats = [
  { icon: TrendingUp, value: "40%", label: "Efficiency Increase" },
  { icon: Users, value: "2x", label: "Lead Generation" },
  { icon: DollarSign, value: "30%", label: "Cost Reduction" },
];

const CaseStudySection = () => (
  <section id="results" className="section-padding relative">
    <div className="gradient-orb w-[500px] h-[500px] bg-glow-secondary bottom-0 right-0 animate-pulse-glow" />
    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Real Results from <span className="glow-text">Real Businesses</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-hover p-8 text-center"
          >
            <s.icon size={24} className="text-primary mx-auto mb-3" />
            <p className="font-display text-4xl font-bold glow-text mb-1">{s.value}</p>
            <p className="text-sm text-muted-foreground">{s.label}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card p-8 md:p-10 max-w-2xl mx-auto text-center glow-border"
      >
        <Quote size={32} className="text-primary/40 mx-auto mb-4" />
        <p className="text-foreground text-lg leading-relaxed mb-6 italic">
          "NeurroxAI transformed our operations. We automated 80% of our customer support and saw a 40% increase in team productivity within the first month."
        </p>
        <div>
          <p className="font-semibold text-foreground">Sarah Johnson</p>
          <p className="text-sm text-muted-foreground">CEO, TechFlow Solutions</p>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CaseStudySection;
