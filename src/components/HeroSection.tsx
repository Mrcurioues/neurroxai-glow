import { motion } from "framer-motion";
import { ArrowRight, Play, Zap, BarChart3, Bot } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Gradient orbs */}
      <div className="gradient-orb w-[600px] h-[600px] bg-glow-primary top-[-200px] right-[-100px] animate-pulse-glow" />
      <div className="gradient-orb w-[400px] h-[400px] bg-glow-secondary bottom-[0px] left-[-100px] animate-pulse-glow" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border/50 bg-secondary/50 backdrop-blur-sm mb-8"
          >
            <Zap size={14} className="text-primary" />
            <span className="text-sm text-muted-foreground">AI-Powered Business Automation</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6"
          >
            Intelligent AI Automation{" "}
            <span className="glow-text">for Modern Businesses</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 text-balance"
          >
            We build AI systems that automate workflows, reduce costs, and scale your business — so you can focus on what matters most.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href="#cta"
              className="group px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold text-base hover:brightness-110 transition-all shadow-[0_0_40px_-10px_hsl(var(--primary)/0.5)] hover:shadow-[0_0_60px_-10px_hsl(var(--primary)/0.7)] flex items-center gap-2"
            >
              Book Free Strategy Call
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#features"
              className="px-8 py-4 rounded-xl border border-border/50 text-foreground font-medium text-base hover:bg-secondary/50 transition-all flex items-center gap-2"
            >
              <Play size={16} />
              View Demo
            </a>
          </motion.div>
        </div>

        {/* Floating dashboard mockup */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="glass-card p-6 md:p-8 glow-border">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-3 h-3 rounded-full bg-glow-secondary/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-green-500/80" />
              <span className="ml-3 text-xs text-muted-foreground">NeurroxAI Dashboard</span>
            </div>
            <div className="grid grid-cols-3 gap-4 mb-6">
              {[
                { icon: Bot, label: "Active Agents", value: "12" },
                { icon: BarChart3, label: "Tasks Automated", value: "2,847" },
                { icon: Zap, label: "Time Saved", value: "340h" },
              ].map((stat) => (
                <div key={stat.label} className="bg-secondary/50 rounded-xl p-4">
                  <stat.icon size={18} className="text-primary mb-2" />
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                  <p className="text-xl font-bold font-display text-foreground">{stat.value}</p>
                </div>
              ))}
            </div>
            <div className="h-32 bg-secondary/30 rounded-xl flex items-center justify-center">
              <div className="flex items-end gap-2 h-20">
                {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ duration: 0.8, delay: 0.8 + i * 0.05 }}
                    className="w-4 md:w-6 rounded-t-md bg-gradient-to-t from-primary/60 to-primary"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
