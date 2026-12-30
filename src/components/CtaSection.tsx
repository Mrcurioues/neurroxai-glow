import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const CtaSection = () => (
  <section id="cta" className="section-padding relative overflow-hidden bg-white">
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 rounded-3xl p-12 md:p-20 text-center relative overflow-hidden text-white shadow-2xl"
      >
        {/* Glow ambient decoration inside CTA */}
        <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-orange-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-blue-500/10 blur-3xl pointer-events-none" />


        <p className="text-zinc-400 mb-10 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          Schedule a free strategy call and discover how custom AI agents can transform your operations today.
        </p>

        <div className="flex justify-center">
          <a
            href="#"
            className="group px-8 py-3.5 rounded-full bg-white hover:bg-zinc-100 text-zinc-950 font-bold text-sm transition-all duration-300 shadow-xl flex items-center gap-4 active:scale-95"
          >
            <span>Book Free Strategy Call</span>
            <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform shadow-md">
              <ArrowRight size={16} strokeWidth={2.5} />
            </div>
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CtaSection;
