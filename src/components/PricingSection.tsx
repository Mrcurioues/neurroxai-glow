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
  <section id="pricing" className="section-padding bg-zinc-50/50 border-t border-zinc-100">
    <div className="max-w-7xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-10 md:mb-16"
      >
        <p className="text-xs font-bold text-orange-600 uppercase tracking-widest mb-2">Flexible Investment</p>
        <h2 className="font-display text-3xl md:text-5xl font-extrabold text-zinc-950 tracking-tight mb-4">
          Simple, Transparent <span className="text-zinc-500 font-medium">Pricing</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-2xl p-8 flex flex-col transition-all duration-300 ${
              plan.highlighted
                ? "bg-zinc-950 text-white shadow-2xl relative border border-zinc-800 md:scale-105 z-10"
                : "bg-white text-zinc-950 border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
            }`}
          >
            {plan.highlighted && (
              <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-orange-500 text-white text-[11px] font-extrabold uppercase tracking-wider shadow-md">
                Most Popular
              </span>
            )}
            <h3 className={`font-display text-xl font-bold mb-1 ${plan.highlighted ? "text-white" : "text-zinc-950"}`}>{plan.name}</h3>
            <p className={`text-xs mb-6 ${plan.highlighted ? "text-zinc-400" : "text-zinc-500"}`}>{plan.desc}</p>
            <div className="mb-6">
              <span className={`font-display text-4xl font-black ${plan.highlighted ? "text-white" : "text-zinc-950"}`}>{plan.price}</span>
              <span className={`text-sm ${plan.highlighted ? "text-zinc-400" : "text-zinc-500"}`}>{plan.period}</span>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
              {plan.features.map((f) => (
                <li key={f} className={`flex items-center gap-2.5 text-xs ${plan.highlighted ? "text-zinc-200" : "text-zinc-700"}`}>
                  <Check size={16} className={plan.highlighted ? "text-orange-400 flex-shrink-0" : "text-orange-500 flex-shrink-0"} />
                  {f}
                </li>
              ))}
            </ul>
            <a
              href="#cta"
              className={`block text-center py-3 rounded-full text-xs font-semibold transition-all ${
                plan.highlighted
                  ? "bg-orange-500 text-white hover:bg-orange-600 shadow-lg"
                  : "bg-zinc-950 text-white hover:bg-zinc-800"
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
