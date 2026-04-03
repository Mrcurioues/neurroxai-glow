import { motion } from "framer-motion";

const logos = ["TechFlow", "DataSync", "CloudNine", "AutoScale", "NeuralNet"];

const TrustSection = () => (
  <section className="py-16 border-y border-border/30">
    <div className="container">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center text-sm text-muted-foreground mb-8"
      >
        Trusted by growing businesses worldwide
      </motion.p>
      <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
        {logos.map((name, i) => (
          <motion.span
            key={name}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-xl font-display font-semibold text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors"
          >
            {name}
          </motion.span>
        ))}
      </div>
    </div>
  </section>
);

export default TrustSection;
