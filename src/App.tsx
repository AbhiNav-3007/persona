/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  ShieldCheck, 
  Cpu, 
  Activity, 
  Lock, 
  Fingerprint, 
  Keyboard, 
  Radar, 
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  ShieldAlert,
  Zap,
  Microscope,
  Box
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Components ---

const Navbar = () => (
  <motion.nav 
    initial={{ y: -100 }}
    animate={{ y: 0 }}
    transition={{ type: "spring", stiffness: 100, damping: 20 }}
    className="fixed top-0 w-full z-50 bg-surface-low border-b border-outline"
  >
    <div className="flex justify-between items-center h-16 px-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-12">
        <a href="#" className="text-xl font-black tracking-tight text-on-surface uppercase font-display">
          Persona
        </a>
        <div className="hidden md:flex gap-8">
          {[
            { name: 'Platform', href: '#platform' },
            { name: 'Solutions', href: '#solutions' },
            { name: 'Intelligence', href: '#intelligence' },
            { name: 'Resources', href: '#resources' }
          ].map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-on-surface-variant hover:text-on-surface transition-colors font-display text-[10px] font-bold uppercase tracking-widest"
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-6">
        <a href="#" className="hidden md:block text-on-surface-variant hover:text-on-surface transition-colors font-display text-[10px] font-bold uppercase tracking-widest">
           Login
        </a>
        <button className="bg-white text-black px-4 py-2 font-display text-[10px] font-bold uppercase tracking-widest hover:bg-brand-accent transition-colors">
          Request Demo
        </button>
      </div>
    </div>
  </motion.nav>
);

const Hero = ({ onStartScan }: { onStartScan: () => void }) => (
  <section id="platform" className="relative pt-32 pb-20 overflow-hidden border-b border-outline">
    {/* Animated Fingerprint Background */}
    <div className="absolute inset-0 -z-10 w-full h-[150%] flex items-start justify-center overflow-hidden pointer-events-none opacity-20 lg:opacity-30">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface-low/80 to-surface-low z-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-surface-low via-transparent to-surface-low z-20" />
      
      <div className="relative w-[1200px] h-[1200px] flex items-center justify-center mix-blend-screen scale-150 translate-y-[-15%] lg:translate-y-[-25%]">
        <Fingerprint className="w-[800px] h-[800px] text-brand-accent/40" strokeWidth={0.3} />
        
        {/* Powering / Scanning Sweep */}
        <motion.div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: 'inset(10% 10% 10% 10%)' }}
        >
          <motion.div
            className="w-full h-1/2 bg-gradient-to-b from-transparent via-brand-accent/30 to-brand-accent/80 border-b-[4px] border-brand-accent filter blur-[4px]"
            animate={{ top: ['-100%', '200%'] }}
            transition={{ duration: 4, ease: "linear", repeat: Infinity }}
            style={{ position: 'absolute' }}
          />
        </motion.div>

        {/* Pulsing Core Glow */}
        <motion.div 
          className="absolute w-[400px] h-[400px] bg-brand-accent/40 rounded-full blur-[120px]"
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
        />
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="lg:col-span-8"
      >
        <h1 className="text-7xl lg:text-9xl mb-8 leading-[0.85]">
          Identity is <br/><span className="text-on-surface-variant">Behavioral DNA</span>
        </h1>
        
        <p className="text-xl text-on-surface-variant mb-12 max-w-xl leading-snug font-light italic">
          Passwords, OTPs, and basic biometrics are static points of failure. <span className="text-on-surface">Persona continuously verifies identity</span> using unique physiological patterns.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <button onClick={onStartScan} className="btn-primary">
            Initialize Scan
          </button>
          <button className="btn-secondary">
             View Protocol
          </button>
        </div>
      </motion.div>

      <div className="lg:col-span-4 hidden lg:flex flex-col items-end">
        <motion.div
           initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
           whileInView={{ rotate: 0, opacity: 1, scale: 1 }}
           viewport={{ once: false }}
           transition={{ duration: 1, type: "spring", bounce: 0.4 }}
           className="w-24 h-24 border border-outline flex items-center justify-center rotate-45 mb-8 hover:border-brand-accent transition-colors"
        >
          <div className="-rotate-45 relative w-12 h-12 flex items-center justify-center overflow-hidden rounded-md">
            <Fingerprint className="w-12 h-12 text-brand-accent/30 absolute" />
            <motion.div 
               animate={{ top: ['0%', '100%', '0%'] }}
               transition={{ duration: 2.5, ease: "linear", repeat: Infinity }}
               className="absolute w-full h-[2px] bg-brand-accent shadow-[0_0_8px_3px_rgba(52,211,153,0.7)] z-10"
            />
            <Fingerprint className="w-12 h-12 text-brand-accent/80 absolute" />
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ delay: 0.3 }}
          className="text-right"
        >
          <p className="label-tech text-white mb-2 underline decoration-brand-accent underline-offset-4">Event-Driven Grid</p>
          <p className="text-[10px] text-on-surface-variant uppercase tracking-widest">Orchestrating regional nodes <br/>with sub-ms overhead.</p>
        </motion.div>
      </div>
    </div>
  </section>
);

const BentoGrid = () => (
  <section id="solutions" className="py-20 max-w-7xl mx-auto px-8">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
      {/* Problem */}
      <motion.div 
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: -20 }}
        viewport={{ once: false }}
        className="md:col-span-5 border-r border-outline pr-12 space-y-8"
      >
        <div>
          <span className="label-tech mb-4 block">The Problem</span>
          <p className="text-2xl font-light leading-snug italic text-on-surface-variant">
            Fragmented data silos causing <span className="text-on-surface font-medium">latency bottlenecks</span> in real-time edge processing for distributed IoT networks.
          </p>
        </div>
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-red-500">
            <div className="w-2 h-2 bg-red-500" />
            <span className="text-xs uppercase font-bold tracking-tighter">Phishable Passwords</span>
          </div>
          <div className="flex items-center gap-3 text-red-500">
            <div className="w-2 h-2 bg-red-500" />
            <span className="text-xs uppercase font-bold tracking-tighter">Interceptable OTPs</span>
          </div>
          <div className="flex items-center gap-3 text-red-500">
            <div className="w-2 h-2 bg-red-500" />
            <span className="text-xs uppercase font-bold tracking-tighter">Spoofable Biometrics</span>
          </div>
        </div>
      </motion.div>

      {/* Solution */}
      <motion.div 
        whileInView={{ opacity: 1, x: 0 }}
        initial={{ opacity: 0, x: 20 }}
        viewport={{ once: false }}
        className="md:col-span-7 theme-panel p-8 flex flex-col justify-between"
      >
        <div>
          <span className="label-tech mb-8 block text-brand-accent">Operational Impact</span>
          <p className="text-2xl font-light leading-snug mb-12">
            A unified <span className="text-brand-accent font-medium underline underline-offset-8">Behavioral Engine</span> that establishes an unbreakable signature baseline.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-12">
            <div>
              <div className="text-6xl font-black">99.9%</div>
              <div className="label-tech border-t border-outline pt-2">Reduction in Sync Jitter</div>
            </div>
            <div>
              <div className="text-6xl font-black">11.4ms</div>
              <div className="label-tech border-t border-outline pt-2">Processing Latency</div>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-outline">
          <button className="w-full py-4 text-xs font-bold uppercase tracking-widest text-brand-accent hover:text-white transition-colors">
            Analyze Protocol Architecture
          </button>
        </div>
      </motion.div>
    </div>
  </section>
);

const FeatureCard = ({ icon: Icon, title, desc, delay }: any) => (
  <motion.div 
    whileInView={{ opacity: 1, y: 0 }}
    initial={{ opacity: 0, y: 20 }}
    viewport={{ once: false }}
    transition={{ delay }}
    className="group border-t border-outline pt-8 transition-all hover:bg-white/5 p-4 -m-4 rounded-xl"
  >
    <div className="flex items-center gap-4 mb-6">
      <div className="w-2 h-2 bg-zinc-700 group-hover:bg-brand-accent transition-colors" />
      <h3 className="text-xs font-bold uppercase tracking-widest">{title}</h3>
    </div>
    <p className="text-on-surface-variant leading-snug font-light text-sm">{desc}</p>
  </motion.div>
);

const BehavioralDemo = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => {
  const [typedContent, setTypedContent] = useState('');
  const [keystrokes, setKeystrokes] = useState<number[]>([]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState<null | 'success' | 'fail'>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const timestamp = performance.now();
    setKeystrokes(prev => [...prev, timestamp]);
  };

  const startAnalysis = () => {
    if (keystrokes.length < 20) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setVerificationResult(Math.random() > 0.2 ? 'success' : 'fail');
    }, 2500);
  };

  const reset = () => {
    setTypedContent('');
    setKeystrokes([]);
    setVerificationResult(null);
    setIsVerifying(false);
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-surface-lowest/95 p-6"
    >
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-2xl border border-outline bg-surface-low p-12 flex flex-col gap-10"
      >
        <div className="flex justify-between items-start">
          <div className="space-y-4">
            <span className="label-tech">Analysis Protocol v1.0.4</span>
            <h2 className="text-5xl font-black uppercase tracking-tighter">Capture Engine</h2>
          </div>
          <button onClick={onClose} className="p-2 border border-outline hover:bg-white/5 transition-colors">
            <span className="label-tech text-white">X</span>
          </button>
        </div>

        <div className="space-y-8">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-brand-accent"></div>
            <span className="font-mono text-sm tracking-tighter text-on-surface-variant">Calibrate profile through direct input sequence.</span>
          </div>
          
          <div className="relative">
            <textarea
              ref={inputRef}
              value={typedContent}
              onChange={(e) => setTypedContent(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isVerifying || verificationResult !== null}
              className="w-full h-40 bg-zinc-900 border border-outline p-6 font-mono text-sm text-brand-accent focus:outline-none focus:border-white transition-all uppercase"
              placeholder="CAPTURING BIOMETRIC STREAM..."
            />
            {isVerifying && (
              <div className="absolute inset-0 bg-surface-low flex flex-col items-center justify-center gap-4">
                <div className="text-[10px] font-bold uppercase tracking-[0.5em] animate-pulse">Processing Neural Output...</div>
              </div>
            )}
            
            <AnimatePresence>
              {verificationResult && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={cn(
                    "absolute inset-0 flex flex-col items-center justify-center gap-6",
                    verificationResult === 'success' ? "bg-brand-accent/5" : "bg-red-500/5"
                  )}
                >
                  <div className="text-center group">
                    <div className={cn(
                      "text-6xl font-black uppercase tracking-tighter mb-2",
                      verificationResult === 'success' ? "text-brand-accent" : "text-red-500"
                    )}>
                      {verificationResult === 'success' ? "Access Granted" : "Threat Detected"}
                    </div>
                    <span className="label-tech">{verificationResult === 'success' ? "Signature correlation: 98.4%" : "Anomaly threshold exceeded"}</span>
                  </div>
                  <button onClick={reset} className="btn-secondary">Restart Cal</button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex items-center justify-between border-t border-outline pt-8">
            <div className="flex gap-1 overflow-hidden max-w-[200px]">
              {keystrokes.map((_, i) => (
                <div key={i} className="w-[1px] h-6 bg-zinc-800" />
              ))}
            </div>
            <button 
              onClick={startAnalysis}
              disabled={keystrokes.length < 20 || isVerifying || verificationResult !== null}
              className="btn-primary"
            >
              Verify Identity
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const TechStack = () => (
  <section id="resources" className="py-20 max-w-7xl mx-auto px-8 border-t border-outline">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false }}
        className="lg:col-span-4"
      >
        <span className="label-tech mb-4 block">System Core</span>
        <h3 className="text-3xl font-black leading-tight">Engineered for <br/>Scale.</h3>
      </motion.div>
      <div className="lg:col-span-8 flex flex-wrap gap-8 justify-center lg:justify-end">
        {['Rust Runtime', 'gRPC Protocol', 'Global Cache', 'TensorFlow'].map((tech, i) => (
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: false }}
            transition={{ delay: i * 0.1 }}
            key={tech} 
            className="group relative flex flex-col items-center justify-center w-36 h-36 rounded-full border border-outline bg-surface hover:border-brand-accent transition-all hover:shadow-[0_0_30px_rgba(52,211,153,0.15)]"
          >
            <div className="absolute inset-0 rounded-full border border-brand-accent/20 scale-[1.15] group-hover:scale-[1.25] transition-transform opacity-50" />
            <div className="absolute inset-0 rounded-full border border-brand-accent/10 scale-[1.3] group-hover:scale-[1.4] transition-transform opacity-30" />
            <div className="w-2 h-2 rounded-full bg-brand-accent mb-3 animate-pulse" />
            <span className="label-tech text-white mb-1 text-center leading-tight mx-4">{tech}</span>
            <span className="text-[8px] text-brand-accent font-mono">ACTIVE</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default function App() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <div className="min-h-screen bg-surface-low text-on-surface">
      <Navbar />
      
      <main>
        <Hero onStartScan={() => setIsDemoOpen(true)} />
        
        <BentoGrid />

        <section id="intelligence" className="py-20 border-b border-outline">
          <div className="max-w-7xl mx-auto px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-end">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                className="lg:col-span-6"
              >
                <span className="label-tech mb-4 block text-brand-accent">Infrastructure</span>
                <h2 className="text-6xl font-black">Core Capabilities</h2>
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-6"
              >
                <p className="text-xl text-on-surface-variant font-light italic leading-snug">
                  Establishing Compute tasks across regional nodes with <span className="text-white font-medium">zero-trust orchestrations</span>.
                </p>
              </motion.div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16">
              <FeatureCard 
                title="Continuous Auth" 
                desc="Persistent verification throughout the entire session lifecycle via regional nodes."
                delay={0.1}
              />
              <FeatureCard 
                title="Typing Biometrics" 
                desc="High-density analysis of flight times and rhythmic input sequences."
                delay={0.2}
              />
              <FeatureCard 
                title="Anomaly Detection" 
                desc="Real-time flagging of deviations via edge computing with sub-ms overhead."
                delay={0.3}
              />
              <FeatureCard 
                title="Adaptive Learning" 
                desc="Self-updating behavioral engine that recalibrates to natural pattern drift."
                delay={0.4}
              />
            </div>
          </div>
        </section>

        <TechStack />
      </main>

      <BehavioralDemo isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />

      <footer className="py-12 px-8 border-t border-outline bg-surface-lowest">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex gap-12">
            <div className="flex items-center gap-4">
              <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">Ingress</span>
              <div className="w-12 h-[1px] bg-zinc-800" />
              <span className="text-[10px] text-brand-accent uppercase font-bold tracking-widest">Persona Core</span>
              <div className="w-12 h-[1px] bg-zinc-800" />
              <span className="text-[10px] text-zinc-600 uppercase font-bold tracking-widest">Node_01</span>
            </div>
          </div>
          <div className="text-[10px] font-mono text-on-surface-variant uppercase tracking-widest">
            STATUS: SECURE // 10.0.42.1 // SHARD_01
          </div>
        </div>
      </footer>
    </div>
  );
}
