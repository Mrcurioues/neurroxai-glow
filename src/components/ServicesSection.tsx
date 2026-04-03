import { motion } from "framer-motion";
import { Repeat, MessageSquare, TrendingUp, Cpu } from "lucide-react";

const services = [
  { icon: Repeat, title: "Automate Repetitive Tasks", desc: "Eliminate manual processes with intelligent automation that works 24/7 without errors." },
  { icon: MessageSquare, title: "AI Chatbots & Voice Agents", desc: "Deploy conversational AI that handles customer interactions naturally and efficiently." },
  { icon: TrendingUp, title: "Sales & Lead Automation", desc: "Capture, qualify, and nurture leads automatically to maximize your conversion rates." },
  { icon: Cpu, title: "Custom AI Systems", desc: "Purpose-built AI solutions tailored to your unique business workflows and goals." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding relative">
    <div className="gradient-orb w-[500px] h-[500px] bg-glow-primary top-0 left-1/2 -translate-x-1/2 animate-pulse-glow" />
    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          AI Solutions That <span className="glow-text">Scale Your Business</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          From automation to intelligence — we deliver end-to-end AI systems.
        </p>
      </motion.div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card-hover p-6 flex flex-col"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
              <s.icon size={22} className="text-primary" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-2 text-foreground">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
