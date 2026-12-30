import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Star, ChevronDown, CheckCircle2, Sparkles } from "lucide-react";
import GreetingRobot from "./GreetingRobot";


const taskOptions = [
  "Research competitors automatically",
  "Create a multi-agent workflow",
  "Automate repetitive business tasks",
  "Research my competitors",
  "Analyze this spreadsheet",
];

const enterpriseLogos = [
  { name: "Slack", icon: "💬" },
  { name: "Notion", icon: "📝" },
  { name: "Stripe", icon: "💳" },
  { name: "Intercom", icon: "💬" },
  { name: "Databricks", icon: "⚡" },
  { name: "Google", icon: "🔍" },
];

const HeroSection = () => {
  const [selectedTask, setSelectedTask] = useState(taskOptions[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <section className="relative min-h-[auto] lg:min-h-[92vh] pt-24 lg:pt-20 pb-8 lg:pb-16 overflow-hidden bg-gradient-to-b from-white via-zinc-50/50 to-white flex flex-col justify-between">
      {/* Full Screen Interactive 3D Spline Scene - Desktop Only */}
      <div className="hidden lg:flex absolute inset-0 w-full h-full items-center justify-center z-0 pointer-events-none">
        {/* Soft Radial Ambient Backlight */}
        <div className="absolute inset-0 m-auto w-[650px] h-[650px] rounded-full bg-glow-primary blur-[120px] opacity-60 pointer-events-none" />
        
        {/* Centered Hero 3D Scene */}
        <div className="relative w-full h-full flex items-center justify-center z-0 overflow-hidden max-w-[350px] sm:max-w-[450px] lg:max-w-[550px] xl:max-w-[600px] aspect-square object-contain mx-auto">
          <GreetingRobot />
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 relative z-10 w-full pointer-events-none">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-center min-h-[auto] lg:min-h-[580px]">
          
          {/* Left Column: Headline, Badge, Copy & Primary CTA */}
          <div className="lg:col-span-5 space-y-4 lg:space-y-4 pointer-events-auto relative z-30 text-center lg:text-left flex flex-col items-center lg:items-start">
            
            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center justify-center lg:justify-start gap-2 px-3 py-1.5 rounded-full bg-orange-50/80 border border-orange-200/80 backdrop-blur-md"
            >
              <span className="px-2 py-0.5 rounded-full bg-orange-500 text-white text-[10px] font-extrabold tracking-wider uppercase">
                PRO
              </span>
              <span className="text-xs font-semibold text-orange-600 tracking-wide uppercase">
                Future of Agentic AI
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold text-zinc-950 tracking-tight leading-[1.08] w-full"
            >
              AI Agents That <br className="hidden sm:inline" />
              Work for You
            </motion.h1>

            {/* Paragraph Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-zinc-600 font-normal max-w-md leading-relaxed"
            >
              Empower your business with AI agents that automate work, optimize workflows, and <br className="hidden sm:inline" /> deliver smarter outcomes every day.
            </motion.p>

          </div>

          {/* Mobile Hero 3D Scene (Flows naturally in grid between text and CTA) */}
          <div className="flex lg:hidden justify-center relative w-[120%] -ml-[10%] h-[360px] my-2 z-0 overflow-hidden order-2 pointer-events-auto">
            <GreetingRobot scale={3.2} />
          </div>

          {/* Left Column Bottom: CTA & Social Proof */}
          <div className="lg:col-span-5 space-y-4 lg:space-y-4 pointer-events-auto relative z-30 order-3 lg:col-start-1 lg:row-start-2 text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Primary Action Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="pt-4 lg:pt-2 flex flex-col sm:flex-row items-center lg:items-start gap-4 w-full justify-center lg:justify-start"
            >
              <a
                href="#cta"
                className="group px-6 py-4 lg:py-2.5 rounded-[20px] lg:rounded-full bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-base lg:text-sm transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-4 active:scale-95 w-full sm:w-fit"
              >
                <span>Book a Demo</span>
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform shadow-md">
                  <ArrowRight size={16} strokeWidth={2.5} />
                </div>
              </a>
            </motion.div>

            {/* Social Proof / Ratings */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="hidden lg:flex pt-4 flex-col items-center lg:flex-row lg:items-center gap-4 border-t border-zinc-200/60 max-w-md mx-auto lg:mx-0 w-full"
            >
              {/* Avatars */}
              <div className="flex -space-x-2.5 overflow-hidden justify-center lg:justify-start w-full lg:w-auto">
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80" alt="User" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80" alt="User" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80" alt="User" />
                <img className="inline-block h-8 w-8 rounded-full ring-2 ring-white object-cover" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80" alt="User" />
              </div>

              {/* Rating Text */}
              <div className="text-xs text-zinc-600 text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start gap-1 font-semibold text-zinc-900">
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <span className="ml-1 text-zinc-900 font-bold">4.9 rating</span>
                </div>
                <p className="text-zinc-500 text-[11px] mt-0.5">Trusted by 8,000+ enterprise teams</p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Floating Interactive AI Task Widget & Stat Cards */}
          <div className="lg:col-span-5 lg:col-start-8 relative flex flex-col items-center lg:items-end space-y-6 lg:space-y-5 pointer-events-auto z-30 order-4 lg:row-start-1 lg:row-span-2">
            
            {/* Top Interactive Prompt Card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="w-full max-w-md bg-white/90 backdrop-blur-2xl rounded-2xl p-5 border border-zinc-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] relative z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-zinc-950 flex items-center justify-center text-white shadow-sm">
                  <Sparkles size={16} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-[11px] font-medium text-zinc-400">I know how to</p>
                  <button
                    onClick={() => setDropdownOpen(!dropdownOpen)}
                    className="w-full text-left font-semibold text-zinc-950 text-sm flex items-center justify-between gap-2 hover:text-orange-600 transition-colors"
                  >
                    <span className="truncate">{selectedTask}</span>
                    <ChevronDown size={16} className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180 text-orange-500" : "text-zinc-400"}`} />
                  </button>
                </div>
              </div>

              {/* Interactive Dropdown Menu */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -5, height: 0 }}
                    animate={{ opacity: 1, y: 0, height: "auto" }}
                    exit={{ opacity: 0, y: -5, height: 0 }}
                    className="mt-3 pt-3 border-t border-zinc-100 space-y-1 overflow-hidden"
                  >
                    {taskOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => {
                          setSelectedTask(option);
                          setDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between ${
                          selectedTask === option
                            ? "bg-zinc-100 text-zinc-950 font-semibold"
                            : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-950"
                        }`}
                      >
                        <span>{option}</span>
                        {selectedTask === option && <CheckCircle2 size={14} className="text-orange-500" />}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Bottom Card: Live Automated Task Stat & Sleep Headline */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="w-full max-w-md space-y-5 lg:space-y-4 pt-2 lg:pt-1"
            >
              {/* Stat Pill Card */}
              <div className="bg-white/90 backdrop-blur-2xl rounded-2xl p-5 border border-zinc-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-zinc-400">Tasks Automated</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-extrabold text-zinc-950 tracking-tight font-display">98.4%</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-500 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
                    ▲ +12% this week
                  </span>
                </div>
              </div>

              {/* Bold Autonix Sleep Tagline */}
              <div className="pt-2 text-center lg:text-right w-full">
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-950 tracking-tight leading-tight">
                  Your AI Agent <br />
                  Don't Sleep.
                </h2>
              </div>
            </motion.div>

          </div>

        </div>
      </div>

      {/* Hero Bottom: Floating Enterprise Logo Bar - Shifted Slightly Higher Upwards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="max-w-7xl mx-auto px-6 w-full pt-6 lg:pt-4 relative z-20 pointer-events-auto"
      >
        <div className="text-center mb-3">
          <p className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest">
            THE WORLD'S LEADING ENTERPRISES
          </p>
        </div>

        {/* Floating White Pill Container - Fixed Height 74px removed for mobile wrap */}
        <div className="bg-white/95 backdrop-blur-xl border border-zinc-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)] rounded-2xl min-h-[74px] py-4 px-6 md:px-12 flex flex-wrap items-center justify-around gap-6 md:gap-8 lg:gap-10">
          {enterpriseLogos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-2 grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all cursor-pointer">
              <span className="text-base">{logo.icon}</span>
              <span className="text-sm font-extrabold text-zinc-800 tracking-tight">{logo.name}</span>
            </div>
          ))}
        </div>
      </motion.div>

    </section>
  );
};

export default HeroSection;
