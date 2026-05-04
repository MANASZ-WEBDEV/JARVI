/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowRight, 
  ChevronRight, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle,
  Github,
  Zap,
  Shield,
  FileSearch,
  Check,
  Cpu
} from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b border-zinc-900/50" aria-label="Main Navigation">
    <div className="flex justify-between items-center px-6 md:px-12 py-5 md:py-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-6 md:gap-16">
        <a href="/" className="text-[10px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-white font-display hover:opacity-80 transition-opacity">
          Jarvi Archive
        </a>
        <div className="hidden lg:flex gap-10 items-center">
          {['Features', 'How it Works', 'Compare'].map(item => (
            <a 
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, '-')}`} 
              className="text-[10px] uppercase tracking-[0.2em] font-semibold text-zinc-400 hover:text-white transition-colors py-2"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
      <motion.button 
        whileHover={{ scale: 1.05, backgroundColor: '#ffffff', color: '#000000' }}
        whileTap={{ scale: 0.95 }}
        className="border border-zinc-800 text-zinc-300 px-6 md:px-8 py-3 rounded-full font-bold text-[9px] md:text-[10px] uppercase tracking-widest transition-all min-w-[120px]"
        aria-label="Download Jarvi App"
      >
        Download
      </motion.button>
    </div>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-[90vh] md:min-h-screen flex flex-col justify-center overflow-hidden px-6 md:px-12 pt-32 pb-20">
    <div className="max-w-7xl mx-auto w-full relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-8 md:space-y-16"
      >
        <div className="flex items-center gap-6">
          <div className="w-12 md:w-20 h-px bg-zinc-800"></div>
          <span className="text-[10px] md:text-[12px] font-bold text-zinc-400 uppercase tracking-[0.4em] md:tracking-[0.6em]">Spatial Context Engine</span>
        </div>
        
        <h1 className="font-display text-[clamp(44px,11vw,140px)] font-black tracking-tighter leading-[0.85] uppercase flex flex-col">
          <span>Spatial</span>
          <span className="text-zinc-900 selection:text-white">Intelligence</span>
          <span className="text-white">Once & For All.</span>
        </h1>
        
        <div className="flex flex-col md:flex-row items-start gap-10 md:gap-16 pt-6 md:pt-12">
          <div className="w-px h-20 md:h-32 bg-zinc-800 hidden md:block"></div>
          <p className="text-[12px] md:text-base font-medium text-zinc-400 max-w-md leading-relaxed uppercase tracking-widest">
            Jarvi indexes every PDF, browser tab, and Slack thread you touch, providing instant memory recall locally on your machine.
          </p>
          
          <div className="hidden lg:block flex-1"></div>
          
          <motion.div 
            whileHover={{ scale: 1.05, borderColor: '#ffffff' }}
            className="w-36 h-36 md:w-44 md:h-44 rounded-full border border-zinc-800 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-500 cursor-pointer group shrink-0"
            role="button"
            aria-label="Get Started with Jarvi"
          >
            <span className="text-[11px] md:text-[12px] font-black uppercase tracking-tighter text-center leading-tight">
              Get<br/>Started
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
);

const HowItWorksCard = ({ title, description, badge, delay = 0 }: { title: string, description: string, badge: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className="relative pl-10 md:pl-16 pb-12 md:pb-20 last:pb-0"
  >
    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-zinc-900 md:bg-zinc-800">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 md:w-5 md:h-5 bg-white rounded-full border-4 md:border-[6px] border-black"></div>
    </div>
    <div className="space-y-4 md:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.3em] px-3 py-1.5 bg-zinc-900 text-zinc-300 rounded border border-zinc-800 self-start">
          {badge}
        </span>
        <h3 className="font-display text-2xl md:text-3xl font-black uppercase tracking-tighter text-white">
          {title}
        </h3>
      </div>
      <p className="text-[11px] md:text-base font-medium text-zinc-400 uppercase leading-relaxed tracking-widest max-w-3xl">
        {description}
      </p>
    </div>
  </motion.div>
);

const HowItWorks = () => (
  <section className="py-24 md:py-48 px-6 md:px-12 bg-black border-t border-zinc-900" id="how-it-works">
    <div className="max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-16 md:gap-24">
        <div className="lg:col-span-5 space-y-6 md:space-y-10 lg:sticky lg:top-40 h-fit">
          <span className="text-[10px] md:text-[12px] font-black tracking-[0.4em] md:tracking-[0.6em] text-zinc-500 uppercase">Operational Protocol</span>
          <h2 className="font-display text-5xl md:text-7xl font-black uppercase tracking-tighter text-white leading-none">
            Deep Memory<br className="hidden md:block" />Structure
          </h2>
          <div className="w-20 md:w-32 h-1.5 bg-white"></div>
          <p className="text-[11px] md:text-sm font-medium text-zinc-400 uppercase leading-relaxed tracking-[0.2em] max-w-xs">
            A brutalist approach to personal background automation and archival logic.
          </p>
        </div>
        
        <div className="lg:col-span-7 pt-8 lg:pt-0">
          <HowItWorksCard 
            badge="Protocol 01"
            title="Zero-Effort Automation"
            description="The biggest differentiator is the Background Ingestion Pipeline. Automatically index text from PDFs, notes, and browser history in the background."
            delay={0}
          />
          <HowItWorksCard 
            badge="Protocol 02"
            title="Browser Integration"
            description="Architecture explicitly includes 'Browser history' and 'Web pages' as core data sources for context retrieval."
            delay={0.1}
          />
          <HowItWorksCard 
            badge="Protocol 03"
            title="Strict Grounding"
            description="Specific RAG Retrieval Logic ensures the synthesized answer is grounded only in your verified local filesystem."
            delay={0.2}
          />
          <HowItWorksCard 
            badge="Protocol 04"
            title="Extreme Privacy"
            description="Localized desktop application using only local vector databases, explicitly forbidding cloud databases for total data sovereignty."
            delay={0.3}
          />
        </div>
      </div>
    </div>
  </section>
);

const FeatureCard = ({ title, description, count, delay = 0 }: { title: string, description: string, count: string, delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay }}
    className="group flex flex-col gap-6 md:gap-10 pt-8 md:pt-14 border-t border-zinc-900 md:border-zinc-800"
  >
    <div className="flex justify-between items-start">
      <span className="text-[10px] md:text-[13px] font-black text-zinc-600 tracking-[0.2em]">{count}</span>
      <div className="p-2 md:p-3 border border-zinc-900 rounded group-hover:border-white transition-all duration-300">
        <Cpu size={18} className="text-zinc-600 group-hover:text-white transition-colors" />
      </div>
    </div>
    <div className="space-y-4">
      <h3 className="font-display text-2xl md:text-4xl font-black uppercase tracking-tighter text-white transition-colors leading-[0.9]">
        {title}
      </h3>
      <p className="text-[11px] md:text-[13px] font-medium text-zinc-400 uppercase leading-relaxed tracking-widest">
        {description}
      </p>
    </div>
  </motion.div>
);

const Features = () => (
  <section className="py-20 md:py-32 px-4 md:px-8 bg-black" id="features">
    <div className="max-w-7xl mx-auto">
      <div className="mb-12 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-4">
          <span className="text-[9px] md:text-[10px] font-black tracking-[0.4em] text-zinc-700 uppercase">Core Architecture</span>
          <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter text-white leading-tight">Engineered for<br className="hidden md:block" />Precision</h2>
        </div>
        <div className="text-4xl md:text-[120px] font-black tracking-tighter leading-none text-zinc-900/50 md:text-zinc-900 select-none hidden sm:block uppercase">Architecture</div>
      </div>
      
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-12">
        <FeatureCard 
          count="01 / 03"
          title="Automated Ingestion"
          description="watches your designated folders and browser sessions, indexing content in real-time as you work."
          delay={0}
        />
        <FeatureCard 
          count="02 / 03"
          title="Local Sovereignty"
          description="Your data never leaves your machine. Local embedding models and vector databases ensure privacy."
          delay={0.1}
        />
        <FeatureCard 
          count="03 / 03"
          title="Citation First"
          description="Jarvi only answers based on your actual files. Every response comes with direct verified citations."
          delay={0.2}
        />
      </div>
    </div>
  </section>
);

const ComparisonTable = () => {
  const comparisonData = [
    { feature: "Zero-effort Automation", a: false, b: false, jarvi: true, d: true },
    { feature: "Offline Operations", a: true, b: true, jarvi: true, d: false },
    { feature: "Privacy-first Architecture", a: true, b: true, jarvi: true, d: "warning" },
    { feature: "Source Integration", a: "Manual", b: "API only", jarvi: "Native Hooks", d: "OS Level" },
  ];

  const RenderStatus = ({ val }: { val: any }) => {
    if (val === true) return <Check size={14} className="mx-auto text-white" />;
    if (val === false) return <div className="text-zinc-800 text-[10px] font-black">X</div>;
    if (val === "warning") return <div className="text-zinc-600 text-[10px] font-black italic">!</div>;
    return <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest">{val}</span>;
  };

  return (
    <section className="py-20 md:py-32 px-4 md:px-8" id="compare">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6 md:gap-8">
          <div className="space-y-4">
            <span className="text-[9px] md:text-[10px] font-black tracking-[0.3em] md:tracking-[0.4em] text-zinc-500 uppercase">Competitive Matrix</span>
            <h2 className="font-display text-4xl md:text-5xl font-black uppercase tracking-tighter text-white">The Intelligence<br className="hidden md:block" />Comparison</h2>
          </div>
          <p className="text-[10px] md:text-xs font-medium text-zinc-400 max-w-xs uppercase leading-relaxed tracking-widest">
            A brutalist comparison of architecture, local privacy, and integration depth.
          </p>
        </div>
        
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
          <div className="min-w-[640px]">
            <table className="w-full border-collapse border-t border-zinc-900">
              <thead>
                <tr className="border-b border-zinc-900">
                  <th className="py-8 px-4 text-left text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500">Metric</th>
                  <th className="py-8 px-4 text-center text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500">AnythingLLM</th>
                  <th className="py-8 px-4 text-center text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500">PrivateGPT</th>
                  <th className="py-8 px-4 text-center text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-black text-white bg-zinc-900/40">Jarvi</th>
                  <th className="py-8 px-4 text-center text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-black text-zinc-500">MS Recall</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, i) => (
                  <tr key={i} className="border-b border-zinc-900/50 group hover:bg-zinc-900/10 transition-colors">
                    <td className="py-6 px-4 text-[10px] md:text-[11px] font-black uppercase tracking-widest text-zinc-500 group-hover:text-white transition-colors">{row.feature}</td>
                    <td className="py-6 px-4 text-center"><RenderStatus val={row.a} /></td>
                    <td className="py-6 px-4 text-center"><RenderStatus val={row.b} /></td>
                    <td className="py-6 px-4 text-center bg-zinc-900/40 border-x border-zinc-900"><RenderStatus val={row.jarvi} /></td>
                    <td className="py-6 px-4 text-center"><RenderStatus val={row.d} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

const CTA = () => (
  <section className="py-20 md:py-32 px-4 md:px-8">
    <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-20 md:pt-32">
      <div className="grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
        <div className="space-y-6 md:space-y-8 text-center md:text-left">
          <span className="text-[9px] md:text-[10px] font-black tracking-[0.3em] md:tracking-[0.4em] text-zinc-400 uppercase">Deployment</span>
          <h2 className="font-display text-[clamp(40px,8vw,96px)] font-black uppercase tracking-tighter leading-[0.9] text-white">
            Regain Your<br className="hidden md:block" />Digital Focus
          </h2>
          <p className="text-[10px] md:text-sm font-medium text-zinc-400 uppercase leading-relaxed tracking-widest max-w-sm mx-auto md:mx-0">
            Join 15,000+ engineers who archive their knowledge locally through automated spatial intelligence.
          </p>
        </div>
        
        <div className="flex justify-center lg:justify-end">
          <motion.div 
            whileHover={{ scale: 1.05, backgroundColor: '#fff', color: '#000' }}
            className="w-48 h-48 md:w-56 md:h-56 rounded-full border border-zinc-800 flex items-center justify-center cursor-pointer transition-all duration-500 group"
          >
            <div className="text-center">
              <span className="text-[12px] md:text-[14px] font-black uppercase tracking-tighter block mb-1">Download</span>
              <span className="text-[8px] md:text-[9px] font-bold uppercase tracking-widest text-zinc-400 group-hover:text-zinc-200 transition-colors">Archive.v2.4.0</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-black border-t border-zinc-900 py-16 md:py-24 px-6 md:px-12">
    <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-12 md:gap-16">
      <div className="col-span-2 md:col-span-1 flex flex-col gap-6">
        <span className="text-sm font-black tracking-[0.3em] uppercase text-white font-display">Jarvi Archive</span>
        <span className="text-[10px] uppercase tracking-[0.4em] text-zinc-500 font-bold italic">Est. 2026</span>
      </div>
      
      <div className="flex flex-col gap-6">
        <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest">Founders</span>
        <div className="flex flex-col gap-3">
          <span className="text-[12px] font-bold uppercase text-zinc-300">Manas Rajani</span>
          <span className="text-[12px] font-bold uppercase text-zinc-300">Love Chouhan</span>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <span className="text-[10px] font-black text-zinc-600 tracking-widest uppercase">Version Info</span>
        <h3 className="text-base font-black uppercase text-zinc-300">ARCHIVE.026.B</h3>
        <span className="text-[10px] uppercase tracking-widest text-zinc-500 italic">Core V2.4.0</span>
      </div>

      <div className="flex flex-col gap-6">
        <span className="text-[10px] font-black text-zinc-600 tracking-widest uppercase">System Links</span>
        <div className="flex flex-col gap-3">
          {['GitHub', 'Twitter', 'Archive'].map(link => (
            <a key={link} href="#" className="text-[11px] uppercase tracking-widest text-zinc-400 hover:text-white transition-colors font-bold py-1 inline-block">{link}</a>
          ))}
        </div>
      </div>

      <div className="col-span-2 md:col-span-1 flex flex-col gap-8 items-center md:items-end justify-center md:justify-end border-t border-zinc-900 pt-10 md:border-0 md:pt-0">
        <p className="text-[10px] uppercase tracking-[0.5em] text-zinc-700 font-black text-center md:text-right leading-loose">
          © 2026 JARVI ARCHIVE<br className="hidden md:block" />THE QUIET INTELLECTUAL.
        </p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Features />
        <HowItWorks />
        <ComparisonTable />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
