import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  { q: "What is AI automation?", a: "AI automation uses artificial intelligence to perform tasks that typically require human effort — like responding to customers, processing data, scheduling, and more — automatically and at scale." },
  { q: "How long does it take to set up?", a: "Most projects are live within 2–4 weeks. Simple automations can be deployed in as little as a few days, while complex custom systems may take longer." },
  { q: "Is it custom to my business?", a: "Absolutely. Every solution we build is tailored to your specific workflows, tools, and business goals. There are no one-size-fits-all templates." },
  { q: "What tools do you integrate with?", a: "We integrate with 200+ tools including Zapier, HubSpot, Salesforce, Slack, Google Workspace, Notion, Stripe, and many more. Custom API integrations are also available." },
];

const FaqSection = () => (
  <section id="faq" className="section-padding">
    <div className="container max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
          Frequently Asked <span className="glow-text">Questions</span>
        </h2>
      </motion.div>

      <Accordion type="single" collapsible className="space-y-3">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <AccordionItem value={`faq-${i}`} className="glass-card px-6 border-border/50">
              <AccordionTrigger className="text-foreground font-medium hover:no-underline py-5">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground pb-5">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          </motion.div>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FaqSection;
