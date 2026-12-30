import { motion } from "framer-motion";
import { Zap, Share2, Hash, Cloud, Chrome, BookOpen, CreditCard, Mail } from "lucide-react";

const tools = [
  { name: "Zapier", icon: Zap, size: "w-16 h-16 md:w-20 md:h-20", pos: "top-[0%] left-[10%] md:top-[5%] md:left-[22%]", iconSize: "w-6 h-6 md:w-8 md:h-8", delay: 0.1 },
  { name: "HubSpot", icon: Share2, size: "w-12 h-12 md:w-16 md:h-16", pos: "top-[-5%] left-[50%] md:top-[0%] md:left-[55%]", iconSize: "w-5 h-5 md:w-6 md:h-6", delay: 0.2 },
  { name: "Salesforce", icon: Cloud, size: "w-20 h-20 md:w-24 md:h-24", pos: "top-[10%] right-[5%] md:top-[15%] md:right-[15%]", iconSize: "w-8 h-8 md:w-10 md:h-10", delay: 0.3 },
  { name: "Google", icon: Chrome, size: "w-12 h-12 md:w-16 md:h-16", pos: "top-[45%] right-[0%] md:top-[50%] md:right-[8%]", iconSize: "w-5 h-5 md:w-6 md:h-6", delay: 0.4 },
  { name: "Stripe", icon: CreditCard, size: "w-16 h-16 md:w-20 md:h-20", pos: "bottom-[5%] right-[10%] md:bottom-[10%] md:right-[22%]", iconSize: "w-6 h-6 md:w-8 md:h-8", delay: 0.5 },
  { name: "Mailchimp", icon: Mail, size: "w-12 h-12 md:w-16 md:h-16", pos: "bottom-[-5%] left-[60%] md:bottom-[5%] md:left-[55%]", iconSize: "w-5 h-5 md:w-6 md:h-6", delay: 0.6 },
  { name: "Slack", icon: Hash, size: "w-20 h-20 md:w-24 md:h-24", pos: "bottom-[10%] left-[5%] md:bottom-[15%] md:left-[18%]", iconSize: "w-8 h-8 md:w-10 md:h-10", delay: 0.7 },
  { name: "Notion", icon: BookOpen, size: "w-14 h-14 md:w-20 md:h-20", pos: "top-[40%] left-[0%] md:top-[45%] md:left-[8%]", iconSize: "w-6 h-6 md:w-8 md:h-8", delay: 0.8 },
];

const IntegrationsSection = () => (
  <section className="py-10 md:py-24 bg-background relative overflow-hidden">
    <div className="container relative z-10 max-w-5xl mx-auto px-4">
      
      <div className="relative w-full min-h-[400px] md:min-h-[500px] flex items-center justify-center">
        
        {/* Central Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center z-20 max-w-lg px-6"
        >
          <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-foreground leading-tight">
            All Your Tools, <br />
            <span className="text-muted-foreground">Perfectly Connected</span>
          </h2>
        </motion.div>

        {/* Floating Tool Bubbles */}
        {tools.map((tool) => {
          const Icon = tool.icon;
          return (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 20,
                delay: tool.delay,
              }}
              className={`absolute ${tool.pos} ${tool.size} z-10`}
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: tool.delay, // Staggered floating animation
                }}
                className="w-full h-full bg-white rounded-full flex items-center justify-center shadow-[0_10px_25px_rgba(0,0,0,0.06),inset_0_4px_10px_rgba(255,255,255,1),inset_0_-4px_10px_rgba(0,0,0,0.02)] border border-black/[0.02]"
              >
                <Icon className={`${tool.iconSize} text-foreground`} strokeWidth={1.5} />
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default IntegrationsSection;
