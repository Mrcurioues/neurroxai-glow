import { motion } from "framer-motion";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "$997",
    period: "/month",
    desc: "Perfect for small businesses getting started with AI.",
    features: ["1 AI automation workflow", "Basic chatbot setup", "Email support", "Monthly optimization"],
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$2,497",
    period: "/month",
    desc: "For growing businesses ready to scale with AI.",
    features: ["5 AI automation workflows", "Advanced chatbot + voice agent", "CRM integration", "Priority support", "Weekly optimization", "Custom dashboards"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    desc: "Full-scale AI transformation for large teams.",
    features: ["Unlimited workflows", "Custom AI models", "Dedicated account manager", "24/7 support", "On-premise option", "SLA guarantee"],
    highlighted: false,
  },
];

const PricingSection = () => (
  <section id="pricing" className="section-padding">
    <div className="container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Simple, Transparent <span className="glow-text">Pricing</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-2xl p-8 flex flex-col ${
              plan.highlighted
                ? "bg-card/80 border-2 border-primary/50 shadow-[0_0_60px_-15px_hsl(var(--primary)/0.4)] relative"
                : "glass-card"
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-primary-foreground text-xs font-semibold">
                Most Popular
              </span>
            )}
            <h3 className="font-display text-xl font-semibold mb-1 text-foreground">{plan.name}</h3>
            <p className="text-sm text-muted-foreground mb-4">{plan.desc}</p>
            <div className="mb-6">
              <span className="font-display text-4xl font-bold text-foreground">{plan.price}</span>
              <span className="text-muted-foreground text-sm">{plan.period}</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-foreground">
                  <Check size={16} className="text-primary flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className={`block text-center py-3 rounded-xl font-medium transition-all ${
                plan.highlighted
                  ? "bg-primary text-primary-foreground hover:brightness-110 shadow-[0_0_30px_-8px_hsl(var(--primary)/0.5)]"
                  : "border border-border/50 text-foreground hover:bg-secondary/50"
              }`}
            >
              Get Started
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default PricingSection;
