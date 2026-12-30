import { motion } from "framer-motion";
import { Zap, DollarSign, Heart, Clock, BarChart3, Expand } from "lucide-react";

const benefits = [
  { icon: Zap, title: "Increased Productivity", desc: "Get more done with less effort through intelligent automation." },
  { icon: DollarSign, title: "Cost Reduction", desc: "Cut operational costs by eliminating manual, repetitive work." },
  { icon: Heart, title: "Better Customer Experience", desc: "Deliver instant, personalized responses around the clock." },
  { icon: Clock, title: "24/7 Automation", desc: "Your AI systems never sleep — they work while you rest." },
  { icon: BarChart3, title: "Data Insights", desc: "Turn raw data into actionable intelligence automatically." },
  { icon: Expand, title: "Scalability", desc: "Grow without limits — AI scales with your business needs." },
];

const BenefitsSection = () => (
  <section className="section-padding">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 md:mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Why Choose <span className="glow-text">NeurroxAI</span>
        </h2>
      </motion.div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {benefits.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass-card-hover p-6"
          >
            <b.icon size={22} className="text-primary mb-3" />
            <h3 className="font-display font-semibold mb-1 text-foreground">{b.title}</h3>
            <p className="text-sm text-muted-foreground">{b.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
