import { motion } from "framer-motion";
import { Repeat, MessageSquare, TrendingUp, Cpu } from "lucide-react";

const services = [
  { icon: Repeat, title: "Automate Repetitive Tasks", desc: "Eliminate manual processes with intelligent automation that works 24/7 without errors." },
  { icon: MessageSquare, title: "AI Chatbots & Voice Agents", desc: "Deploy conversational AI that handles customer interactions naturally and efficiently." },
  { icon: TrendingUp, title: "Sales & Lead Automation", desc: "Capture, qualify, and nurture leads automatically to maximize your conversion rates." },
  { icon: Cpu, title: "Custom AI Systems", desc: "Purpose-built AI solutions tailored to your unique business workflows and goals." },
];

const ServicesSection = () => (
  <section id="services" className="section-padding relative overflow-hidden">
    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12 md:mb-20"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          AI Solutions That <span className="glow-text">Scale Your Business</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          From automation to intelligence — we deliver end-to-end AI systems.
        </p>
      </motion.div>

      <div className="relative max-w-lg mx-auto flex flex-col">
        {services.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="relative flex flex-col items-center text-center w-full"
          >
            {/* Large Background Number */}
            <div className="absolute left-1/2 -translate-x-1/2 top-[-20px] md:top-[-10px] text-[120px] md:text-[140px] leading-none font-black text-primary/[0.03] pointer-events-none -z-10 select-none">
              {i + 1}
            </div>

            {/* Icon Box */}
            <div className="relative z-20 mb-6 mt-4 flex justify-center">
              <div className="w-16 h-16 rounded-2xl bg-background/80 backdrop-blur-md border border-primary/20 shadow-[0_0_20px_rgba(var(--primary),0.1)] flex items-center justify-center transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(var(--primary),0.2)] group cursor-pointer">
                <s.icon size={26} className="text-primary transition-transform duration-300 group-hover:scale-110" />
              </div>
            </div>

            {/* Text Content */}
            <div className="flex flex-col items-center px-4 relative z-10 mb-2">
              <h3 className="font-display font-semibold text-xl md:text-2xl mb-3 text-foreground">{s.title}</h3>
              <p className="text-base text-muted-foreground leading-relaxed max-w-[320px] md:max-w-[420px]">
                {s.desc}
              </p>
            </div>

            {/* Vertical connecting line */}
            {i !== services.length - 1 && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                whileInView={{ height: 80, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="w-px bg-gradient-to-b from-primary/40 to-transparent mt-4 mb-4 md:mt-8 md:mb-8" 
              />
            )}
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ServicesSection;
