import { motion } from "framer-motion";
import { Search, PenTool, Code2, Rocket } from "lucide-react";

const steps = [
  { icon: Search, title: "Analyze", desc: "We study your workflows and identify automation opportunities." },
  { icon: PenTool, title: "Design", desc: "We architect a custom AI solution tailored to your needs." },
  { icon: Code2, title: "Build", desc: "Our team builds and integrates the AI system into your stack." },
  { icon: Rocket, title: "Optimize", desc: "We monitor, refine, and scale your automation for peak performance." },
];

const ProcessSection = () => (
  <section id="process" className="section-padding relative">
    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 md:mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Our Simple, <span className="glow-text">Smart Process</span>
        </h2>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-hover p-6 text-center"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <s.icon size={24} className="text-primary" />
            </div>
            <span className="text-xs font-semibold text-primary mb-2 block">Step {i + 1}</span>
            <h3 className="font-display text-lg font-semibold mb-2 text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSection;
