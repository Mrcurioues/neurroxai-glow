import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Calendar, Link2, Users, Bot } from "lucide-react";

const features = [
  {
    id: "scheduling",
    icon: Calendar,
    label: "Scheduling",
    title: "Automate Your Entire Scheduling Flow",
    desc: "Let AI manage appointments, reminders, and follow-ups. Never miss a meeting or lose a lead again.",
    stats: [
      { label: "Time Saved", value: "10h/wk" },
      { label: "No-shows", value: "-60%" },
      { label: "Bookings", value: "+40%" },
    ],
  },
  {
    id: "integrations",
    icon: Link2,
    label: "Integrations",
    title: "Connect All Your Favorite Tools",
    desc: "Our AI systems integrate with 200+ tools to create a unified, automated workflow across your entire stack.",
    stats: [
      { label: "Data Syncs", value: "Instant" },
      { label: "Supported", value: "200+" },
      { label: "Manual Work", value: "-90%" },
    ],
  },
  {
    id: "team",
    icon: Users,
    label: "Team Management",
    title: "Supercharge Team Productivity",
    desc: "AI-powered task assignment, progress tracking, and performance insights to keep your team at peak efficiency.",
    stats: [
      { label: "Productivity", value: "+35%" },
      { label: "Routing", value: "Smart" },
      { label: "Bottlenecks", value: "0" },
    ],
  },
  {
    id: "assistant",
    icon: Bot,
    label: "AI Assistant",
    title: "Your 24/7 Intelligent Assistant",
    desc: "A trained AI assistant that handles customer queries, internal requests, and data analysis around the clock.",
    stats: [
      { label: "Availability", value: "24/7" },
      { label: "Response", value: "<1s" },
      { label: "Resolution", value: "85%" },
    ],
  },
];

const FeaturesSection = () => {
  const [active, setActive] = useState(0);

  const handleNext = () => setActive((prev) => (prev + 1) % features.length);
  const handlePrev = () => setActive((prev) => (prev - 1 + features.length) % features.length);

  // Helper to determine index offsets
  const getIndex = (offset: number) => (active + offset + features.length) % features.length;

  return (
    <section id="features" className="py-12 md:py-24 bg-background overflow-hidden relative">
      <div className="container relative z-10 max-w-7xl mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-background border border-border text-[11px] font-bold tracking-widest uppercase mb-6 shadow-sm"
          >
             <span className="text-muted-foreground">005</span>
             <span className="w-1 h-1 rounded-full bg-primary" />
             <span className="text-foreground">Features</span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl md:text-5xl font-bold tracking-tight text-foreground"
          >
            What We've Built
          </motion.h2>
        </div>

        {/* Carousel Container */}
        <div className="relative w-full max-w-5xl mx-auto h-[600px] md:h-[450px] flex items-center justify-center">
          
          {/* Navigation Arrows (Desktop Only) */}
          <button 
            onClick={handlePrev} 
            className="hidden md:flex absolute left-0 md:-left-6 z-40 w-12 h-12 rounded-full bg-background text-foreground border border-border items-center justify-center shadow-lg hover:scale-105 hover:border-primary hover:text-primary transition-all"
            aria-label="Previous Feature"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={handleNext} 
            className="hidden md:flex absolute right-0 md:-right-6 z-40 w-12 h-12 rounded-full bg-background text-foreground border border-border items-center justify-center shadow-lg hover:scale-105 hover:border-primary hover:text-primary transition-all"
            aria-label="Next Feature"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Cards */}
          <div className="relative w-full max-w-[850px] h-full flex items-center justify-center pointer-events-none px-4 md:px-0">
             <AnimatePresence mode="popLayout">
               {features.map((feature, i) => {
                 const isActive = active === i;
                 const isPrev = getIndex(-1) === i;
                 const isNext = getIndex(1) === i;
                 
                 if (!isActive && !isPrev && !isNext) return null;

                 let position: "active" | "left" | "right" = "active";
                 if (isPrev) position = "left";
                 if (isNext) position = "right";

                 const variants = {
                   active: {
                     x: 0,
                     scale: 1,
                     zIndex: 30,
                     opacity: 1,
                     filter: "blur(0px)",
                   },
                   left: {
                     x: "-25%",
                     scale: 0.85,
                     zIndex: 10,
                     opacity: 0.5,
                     filter: "blur(4px)",
                   },
                   right: {
                     x: "25%",
                     scale: 0.85,
                     zIndex: 10,
                     opacity: 0.5,
                     filter: "blur(4px)",
                   }
                 };

                 const FeatureIcon = feature.icon;

                 return (
                   <motion.div
                     key={feature.id}
                     variants={variants}
                     initial={position}
                     animate={position}
                     exit={{ opacity: 0, scale: 0.8, zIndex: 0 }}
                     transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                     className={`absolute w-full max-w-full h-full md:h-[400px] bg-card rounded-[2.5rem] p-2 md:p-3 flex flex-col md:flex-row shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] border border-border ${isActive ? 'pointer-events-auto' : ''}`}
                   >
                     {/* Left Dark Box */}
                     <div className="w-full md:w-[45%] h-[200px] md:h-full bg-foreground rounded-[2rem] flex items-center justify-center p-8 relative overflow-hidden shrink-0">
                       <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-10" />
                       <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,transparent_60%)]" />
                       <motion.div
                         initial={{ scale: 0.8, opacity: 0 }}
                         animate={{ scale: isActive ? 1 : 0.8, opacity: isActive ? 1 : 0.5 }}
                         transition={{ duration: 0.5, delay: 0.1 }}
                       >
                         <FeatureIcon className="w-20 h-20 md:w-28 md:h-28 text-primary drop-shadow-[0_0_15px_rgba(var(--primary),0.5)] opacity-90" strokeWidth={1.5} />
                       </motion.div>
                     </div>

                     {/* Right Content */}
                     <div className="w-full md:w-[55%] p-6 md:p-10 flex flex-col h-full justify-center bg-card rounded-r-[2rem]">
                       <div>
                         <div className="flex items-center gap-2 mb-4 md:mb-6">
                           <FeatureIcon className="w-5 h-5 text-primary" />
                           <span className="text-xs md:text-sm font-bold text-foreground tracking-wider uppercase">{feature.label}</span>
                         </div>
                         
                         <h3 className="text-xl md:text-3xl font-bold text-foreground mb-3 md:mb-4 leading-tight tracking-tight">
                           {feature.title}
                         </h3>
                         
                         <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6 md:mb-8 line-clamp-2 md:line-clamp-none">
                           {feature.desc}
                         </p>
                         
                         <button className="group flex items-center gap-2 text-xs md:text-sm font-semibold text-foreground mb-6 md:mb-10 hover:text-primary transition-colors">
                           Read More
                           <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                             <ArrowRight className="w-3 h-3" />
                           </div>
                         </button>
                       </div>
                       
                       <div className="flex items-center justify-between gap-2 md:gap-4 pt-4 md:pt-6 border-t border-border mt-auto">
                         {feature.stats.map((s, idx) => (
                           <div key={idx} className="text-center md:text-left">
                             <div className="text-lg md:text-2xl font-bold text-foreground tracking-tight">{s.value}</div>
                             <div className="text-[10px] md:text-xs text-muted-foreground font-medium mt-1">{s.label}</div>
                           </div>
                         ))}
                       </div>
                     </div>
                   </motion.div>
                 );
               })}
             </AnimatePresence>
          </div>
        </div>

        {/* Pagination & Bottom Button */}
        <div className="flex flex-col items-center justify-center mt-8 md:mt-16 gap-8">
          {/* Pagination dots */}
          <div className="flex items-center gap-2">
            {features.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  active === i ? "w-6 bg-primary" : "w-1.5 bg-border hover:bg-primary/50"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button className="px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20">
            Explore all Case Studies
          </button>
        </div>

      </div>
    </section>
  );
};

export default FeaturesSection;
