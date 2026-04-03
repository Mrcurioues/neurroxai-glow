import { motion } from "framer-motion";

const tools = ["Zapier", "HubSpot", "Slack", "Salesforce", "Google", "Notion", "Stripe", "Mailchimp"];

const IntegrationsSection = () => (
  <section className="section-padding relative">
    <div className="gradient-orb w-[400px] h-[400px] bg-glow-primary top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse-glow" />
    <div className="container relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-16"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          All Your Tools, <span className="glow-text">Perfectly Connected</span>
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Seamlessly integrate with 200+ tools and platforms your team already uses.
        </p>
      </motion.div>

      <div className="flex flex-wrap justify-center gap-4 max-w-2xl mx-auto">
        {tools.map((tool, i) => (
          <motion.div
            key={tool}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="glass-card-hover px-6 py-4 flex items-center gap-3"
          >
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-bold text-primary">{tool[0]}</span>
            </div>
            <span className="text-sm font-medium text-foreground">{tool}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default IntegrationsSection;
