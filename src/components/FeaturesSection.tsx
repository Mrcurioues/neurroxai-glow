import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Link2, Users, Bot, Check } from "lucide-react";

const tabs = [
  {
    id: "scheduling",
    icon: Calendar,
    label: "Scheduling Automation",
    title: "Automate Your Entire Scheduling Flow",
    desc: "Let AI manage appointments, reminders, and follow-ups. Never miss a meeting or lose a lead again.",
    features: ["Smart calendar sync", "Automated reminders", "Conflict resolution", "Multi-timezone support"],
  },
  {
    id: "integrations",
    icon: Link2,
    label: "Seamless Integrations",
    title: "Connect All Your Favorite Tools",
    desc: "Our AI systems integrate with 200+ tools to create a unified, automated workflow across your entire stack.",
    features: ["200+ integrations", "Real-time data sync", "Custom API connections", "Zero-code setup"],
  },
  {
    id: "team",
    icon: Users,
    label: "Team Management",
    title: "Supercharge Team Productivity",
    desc: "AI-powered task assignment, progress tracking, and performance insights to keep your team at peak efficiency.",
    features: ["Smart task routing", "Performance analytics", "Workload balancing", "Automated reports"],
  },
  {
    id: "assistant",
    icon: Bot,
    label: "AI Assistant",
    title: "Your 24/7 Intelligent Assistant",
    desc: "A trained AI assistant that handles customer queries, internal requests, and data analysis around the clock.",
    features: ["Natural language processing", "Context awareness", "Multi-channel support", "Learning & adapting"],
  },
];

const FeaturesSection = () => {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <section id="features" className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Powerful Features, <span className="glow-text">Simple Experience</span>
          </h2>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {tabs.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active === i
                  ? "bg-primary text-primary-foreground shadow-[0_0_30px_-8px_hsl(var(--primary)/0.5)]"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              <t.icon size={16} />
              {t.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={tab.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <div>
              <h3 className="font-display text-2xl md:text-3xl font-bold mb-4 text-foreground">{tab.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{tab.desc}</p>
              <ul className="space-y-3">
                {tab.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-foreground">
                    <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <Check size={12} className="text-primary" />
                    </div>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="glass-card p-8 glow-border">
              <div className="space-y-4">
                {tab.features.map((f, i) => (
                  <motion.div
                    key={f}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-secondary/30"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <tab.icon size={18} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{f}</p>
                      <p className="text-xs text-muted-foreground">Active & running</p>
                    </div>
                    <div className="ml-auto w-2 h-2 rounded-full bg-green-500" />
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default FeaturesSection;
