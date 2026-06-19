"use client";

import { useEffect, useState } from "react";
import { motion, Variants } from "framer-motion";
import { InfiniteMarquee } from "@/components/InfiniteMarquee";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { NumberTicker } from "@/components/NumberTicker";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { 
  Droplet, 
  Egg, 
  Rat, 
  Dog, 
  ArrowRight, 
  MessageSquare, 
  Microscope, 
  Factory, 
  Earth, 
  ClipboardCheck, 
  Beaker,
  Shrimp,
  Bird,
  TrendingDown,
  ShieldCheck,
  Send,
  Info
} from "lucide-react";

const fadeUpVariant: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrollProgress((winScroll / height) * 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen bg-surface text-foreground overflow-x-hidden pb-20 md:pb-0">
      {/* Background gradients */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_20%_0%,oklch(0.92_0.05_158/0.6),transparent_60%),radial-gradient(50%_40%_at_100%_30%,oklch(0.95_0.08_75/0.35),transparent_70%)]" />
      </div>

      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-data-amber origin-left z-[100]" 
        style={{ scaleX: scrollProgress / 100 }}
      />

      {/* Top Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="fixed top-0 inset-x-0 z-50 px-6 py-3 flex items-center justify-between bg-white/70 backdrop-blur-xl border-b border-white/40 shadow-[0_1px_0_rgba(27,67,50,0.04)]"
      >
        <a className="flex items-center gap-2" href="/">
          <span className="grid place-items-center size-9 rounded-lg bg-deep-forest text-primary-foreground">
            <Beaker className="size-5" />
          </span>
          <span className="font-display font-bold text-deep-forest tracking-tight">GIIAVA Feed</span>
        </a>
        <div className="hidden md:flex items-center gap-1 text-sm">
          <a className="px-3 py-2 rounded-md text-deep-forest font-semibold transition-colors" href="/">Home</a>
          <a href="#" className="px-3 py-2 rounded-md text-foreground/70 hover:text-deep-forest transition-colors">Poultry</a>
          <a href="#problems" className="px-3 py-2 text-foreground/70 hover:text-deep-forest transition-colors">Solutions</a>
          <a href="#why" className="px-3 py-2 text-foreground/70 hover:text-deep-forest transition-colors">Why GIIAVA</a>
        </div>
        <Dialog open={formOpen} onOpenChange={setFormOpen}>
          <DialogTrigger render={
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-lg bg-deep-forest text-primary-foreground px-4 py-2 text-sm font-semibold shadow-[0_6px_20px_-8px_rgba(27,67,50,0.6)] transition-colors"
            />
          }>
            Request Trial
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] bg-surface-white border-outline-variant/30 shadow-2xl rounded-2xl">
            <DialogHeader>
              <DialogTitle className="text-deep-forest font-headline-md">Request a Trial Sample</DialogTitle>
              <DialogDescription className="text-on-surface-variant text-body-md">
                Our technical team will review your requirements and be in touch within 24 hours.
              </DialogDescription>
            </DialogHeader>
            <LeadCaptureForm onSuccess={() => setFormOpen(false)} />
          </DialogContent>
        </Dialog>
      </motion.nav>

      <main>
        {/* Hero Section */}
        <section className="relative min-h-[100svh] flex items-center px-6 pt-24 pb-16 overflow-hidden isolate">
          <div className="absolute inset-0 z-0">
            <motion.img 
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 10, ease: "easeOut" }}
              src="/hero-bg.jfif" 
              alt="Hero background" 
              className="size-full object-cover" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-deep-forest/85 via-deep-forest/55 to-deep-forest/15"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-deep-forest/60 via-transparent to-transparent"></div>
          </div>
          
          <div className="relative z-10 max-w-6xl mx-auto w-full grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.p variants={fadeUpVariant} className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-soft-sage/90 mb-5">
                Specialty feed ingredients · Since 2003
              </motion.p>
              <motion.h1 variants={fadeUpVariant} className="text-4xl md:text-6xl font-display font-bold leading-[1.05] text-white">
                Better FCR. Better milk yield. <span className="text-data-amber">Lower cost per kg of output.</span>
              </motion.h1>
              <motion.p variants={fadeUpVariant} className="mt-6 text-base md:text-lg text-soft-sage/90 max-w-xl leading-relaxed">
                Phospholipids, fractionated bypass fat, and standalone productivity boosters for aqua, poultry, and dairy. We sell on the output side of your ration economics.
              </motion.p>
              <motion.div variants={fadeUpVariant} className="mt-8 flex flex-col sm:flex-row gap-3">
                <motion.button 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setFormOpen(true)} 
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-data-amber text-deep-forest font-semibold px-6 py-3.5 shadow-[0_14px_40px_-12px_rgba(245,176,65,0.65)] transition-colors"
                >
                  Request a trial sample <ArrowRight className="size-4" />
                </motion.button>
                <motion.a 
                  whileHover={{ backgroundColor: "rgba(255,255,255,0.15)" }}
                  whileTap={{ scale: 0.95 }}
                  href="#problems" 
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 border border-white/30 backdrop-blur-md text-white font-semibold px-6 py-3.5 transition-colors"
                >
                  See what we solve
                </motion.a>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              className="hidden lg:block rounded-3xl p-6 bg-gradient-to-br from-emerald-900/80 to-emerald-950/90 border border-emerald-700/40 backdrop-blur-xl shadow-[0_0_60px_-12px_rgba(245,176,65,0.35),inset_0_1px_0_0_rgba(255,255,255,0.1)] text-white/90"
            >
              <p className="text-xs uppercase tracking-widest text-data-amber font-semibold mb-4">Live ration metrics</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white/8 border border-white/15 p-4 backdrop-blur-md">
                  <div className="text-2xl font-display font-bold text-data-amber drop-shadow-[0_1px_4px_rgba(245,176,65,0.35)]">
                    <NumberTicker value={-0.08} decimals={2} direction="down" />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-emerald-100/80 mt-1">Avg FCR lift</div>
                </div>
                <div className="rounded-2xl bg-white/8 border border-white/15 p-4 backdrop-blur-md">
                  <div className="text-2xl font-display font-bold text-data-amber drop-shadow-[0_1px_4px_rgba(245,176,65,0.35)]">
                    +<NumberTicker value={62} delay={0.5} /> kcal/kg
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-emerald-100/80 mt-1">ME recovered</div>
                </div>
                <div className="rounded-2xl bg-white/8 border border-white/15 p-4 backdrop-blur-md">
                  <div className="text-2xl font-display font-bold text-data-amber drop-shadow-[0_1px_4px_rgba(245,176,65,0.35)]">
                    <NumberTicker value={48} delay={0.8} /> h
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-emerald-100/80 mt-1">Trial response</div>
                </div>
                <div className="rounded-2xl bg-white/8 border border-white/15 p-4 backdrop-blur-md">
                  <div className="text-2xl font-display font-bold text-data-amber drop-shadow-[0_1px_4px_rgba(245,176,65,0.35)]">
                    <NumberTicker value={3} delay={1.1} />
                  </div>
                  <div className="text-[11px] uppercase tracking-wider text-emerald-100/80 mt-1">Continents</div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Species Strip */}
        <div className="bg-deep-forest text-primary-foreground border-y border-white/10 py-8 px-6 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-6xl mx-auto flex gap-4 overflow-x-auto hide-scrollbar"
          >
            <motion.div variants={fadeUpVariant} className="flex-shrink-0 min-w-[150px]">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center px-5 py-4 rounded-2xl hover:bg-white/5 transition cursor-pointer">
                <Droplet className="mx-auto size-7 text-data-amber" />
                <div className="mt-2 font-semibold text-sm">Aqua</div>
                <div className="text-[11px] text-soft-sage/70 mt-0.5">Shrimp & Finfish</div>
              </motion.div>
            </motion.div>
            <motion.div variants={fadeUpVariant} className="flex-shrink-0 min-w-[150px]">
              <motion.a whileHover={{ scale: 1.05 }} href="#" className="block text-center px-5 py-4 rounded-2xl hover:bg-white/5 transition">
                <Egg className="mx-auto size-7 text-data-amber" />
                <div className="mt-2 font-semibold text-sm">Poultry</div>
                <div className="text-[11px] text-soft-sage/70 mt-0.5">Broiler & Layer</div>
              </motion.a>
            </motion.div>
            <motion.div variants={fadeUpVariant} className="flex-shrink-0 min-w-[150px]">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center px-5 py-4 rounded-2xl hover:bg-white/5 transition cursor-pointer">
                <Dog className="mx-auto size-7 text-data-amber" />
                <div className="mt-2 font-semibold text-sm">Dairy</div>
                <div className="text-[11px] text-soft-sage/70 mt-0.5">Transition cows</div>
              </motion.div>
            </motion.div>
            <motion.div variants={fadeUpVariant} className="flex-shrink-0 min-w-[150px]">
              <motion.div whileHover={{ scale: 1.05 }} className="text-center px-5 py-4 rounded-2xl hover:bg-white/5 transition cursor-pointer">
                <Rat className="mx-auto size-7 text-data-amber" />
                <div className="mt-2 font-semibold text-sm">Swine</div>
                <div className="text-[11px] text-soft-sage/70 mt-0.5">Monogastrics</div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Marquee */}
        <InfiniteMarquee />

        {/* Problems Section */}
        <section id="problems" className="py-20 px-6 relative bg-white/40">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep-forest leading-tight">
                Four production problems we get hired to fix
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl">
                These are the conversations we have weekly with hatchery managers, feed-mill technical heads, and integrator nutritionists.
              </p>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="mt-12 grid md:grid-cols-2 gap-6"
            >
              {[
                {
                  title: "Shrimp post-larva survival isn't where you want it",
                  desc: "Crustaceans don't have a vertebrate-style bile system, and shrimp post-larvae cannot synthesise phosphatidylcholine fast enough. Dietary phospholipid supplementation supplies the PC the animal can't make in time.",
                  tag: "Solution: GIIOFEED-Ly",
                  icon: Shrimp,
                  action: "GIIOFEED-Ly for aquaculture",
                  border: "border-data-amber"
                },
                {
                  title: "7-day broiler weights miss target; uniformity drifts",
                  desc: "Bile production in chicks under 21 days is the gating factor on fat absorption; phospholipid supplementation closes the gap so the metabolisable energy actually lands in the bird.",
                  tag: "Solution: Early Supplementation",
                  icon: Bird,
                  action: "For poultry integrators",
                  border: "border-deep-forest"
                },
                {
                  title: "Cows are losing body condition in early lactation",
                  desc: "Rumen-bypass fat lifts ration energy density without rumen acidification; bypass choline supports the liver through the negative-energy-balance window.",
                  tag: "Solution: MilkGro",
                  icon: Dog,
                  action: "MilkGro for dairy",
                  border: "border-data-amber"
                },
                {
                  title: "Your feed cost per kg liveweight keeps creeping up",
                  desc: "FatXcel-BR lets the integrator reduce added-fat inclusion, taking cost out of the ration without losing performance. Output side is where the margin is.",
                  tag: "Solution: FatXcel",
                  icon: TrendingDown,
                  action: "FatXcel-BR & -EG",
                  border: "border-deep-forest"
                }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  variants={fadeUpVariant}
                  whileHover={{ y: -5, scale: 1.01 }}
                  className={`glass-glow rounded-3xl p-7 border-l-4 ${item.border} h-full flex flex-col shadow-sm transition-shadow hover:shadow-xl`}
                >
                  <div className="flex items-start justify-between mb-5 gap-3">
                    <div className="grid place-items-center size-12 rounded-xl bg-deep-forest text-primary-foreground shrink-0 shadow-md">
                      <item.icon className="size-6" />
                    </div>
                    <span className="bg-soft-sage/60 text-deep-forest px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-semibold text-deep-forest leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed text-sm">
                    {item.desc}
                  </p>
                  <button onClick={() => setFormOpen(true)} className="mt-auto pt-5 inline-flex items-center gap-2 text-deep-forest font-semibold text-sm group text-left">
                    {item.action}
                    <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Why GIIAVA Section */}
        <section id="why" className="py-20 px-6 relative bg-white/40 border-t border-deep-forest/5">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-5xl font-display font-bold text-deep-forest">
                Why integrators choose GIIAVA Feed
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl">
                We compete on technical depth, multi-region supply, and verifiable on-site trial protocols.
              </p>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="mt-12 grid sm:grid-cols-2 gap-4"
            >
              {[
                { title: "Bench-testable claims", desc: "30-minute stability protocols to verify active content on-site.", icon: Microscope },
                { title: "Manufactured, not traded", desc: "Own de-oiling and downstream processing.", icon: Factory },
                { title: "Three-continent supply", desc: "Hubs in India, Singapore, and the Netherlands.", icon: Earth },
                { title: "Trial-data partnership", desc: "Design in-house validation protocols with our technical team.", icon: ClipboardCheck }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  variants={fadeUpVariant}
                  whileHover={{ scale: 1.02 }}
                  className="flex gap-4 p-5 rounded-2xl glass-glow h-full hover:shadow-lg transition-shadow cursor-default"
                >
                  <div className="flex-shrink-0 grid place-items-center size-12 rounded-xl bg-gradient-to-br from-deep-forest to-deep-forest-deeper text-primary-foreground shadow-md">
                    <item.icon className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display font-semibold text-deep-forest">{item.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 flex flex-wrap justify-center gap-2"
            >
              <span className="inline-flex items-center gap-1.5 bg-white/80 border border-border px-4 py-2 rounded-full text-sm font-semibold text-deep-forest shadow-sm">
                <ShieldCheck className="size-4 text-data-amber" /> FSSC 22000
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/80 border border-border px-4 py-2 rounded-full text-sm font-semibold text-deep-forest shadow-sm">
                <ShieldCheck className="size-4 text-data-amber" /> Halal
              </span>
              <span className="inline-flex items-center gap-1.5 bg-white/80 border border-border px-4 py-2 rounded-full text-sm font-semibold text-deep-forest shadow-sm">
                <ShieldCheck className="size-4 text-data-amber" /> Kosher
              </span>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="cta" className="relative py-24 px-6 overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-deep-forest"></div>
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(245,176,65,0.18),transparent_70%)]"></div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-3xl mx-auto text-center"
          >
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold text-data-amber leading-tight">
                Send us the species and the ration. We'll send a trial sample.
              </h2>
              <div className="mt-6 bg-[#c1ecd4] text-[#1B4332] max-w-xl mx-auto flex items-start sm:items-center justify-center gap-3 text-left sm:text-center px-6 py-4 rounded-2xl shadow-xl font-medium">
                <Info className="size-6 shrink-0 mt-0.5 sm:mt-0 opacity-80" />
                <span className="leading-snug">Three lines of brief — species, stage, current ration energy density or FCR baseline — and we'll send a technical contact in 48 hours.</span>
              </div>
            </div>
            
            <div className="mt-10">
              <div className="glass-glow rounded-2xl p-6 md:p-8 text-left bg-white/10 border-white/20 shadow-2xl">
                <LeadCaptureForm onSuccess={() => console.log('success inline')} />
              </div>
            </div>
            
            <div className="mt-8">
              <a href="#" className="inline-flex items-center justify-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm font-semibold">
                <MessageSquare className="size-4" /> Prefer WhatsApp? Chat with our team
              </a>
            </div>
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="bg-white text-black px-6 py-16 border-t border-border relative z-10">
          <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 text-black">
                <span className="grid place-items-center size-9 rounded-lg bg-data-amber text-black shadow-sm">
                  <Beaker className="size-5" />
                </span>
                <span className="font-display font-bold">GIIAVA Feed</span>
              </div>
              <p className="mt-4 text-sm max-w-sm text-black">
                Precision nutrition for global supply. Phospholipids, bypass fat, and productivity boosters for aqua, poultry, and dairy.
              </p>
              <p className="mt-4 text-sm font-semibold text-black">info@giiava.com</p>
            </div>
            
            <div>
              <h5 className="text-xs uppercase tracking-widest text-black/60 font-semibold mb-3">Products</h5>
              <ul className="space-y-2 text-sm text-black">
                <li><a className="hover:text-data-amber transition" href="#">GIIOFEED-Ly</a></li>
                <li><a className="hover:text-data-amber transition" href="#">MilkGro</a></li>
                <li><a className="hover:text-data-amber transition" href="#">FatXcel</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="text-xs uppercase tracking-widest text-black/60 font-semibold mb-3">Offices</h5>
              <ul className="space-y-1.5 text-sm text-black">
                <li>India · +91 20 25469360</li>
                <li>Singapore · +65 6515 5121</li>
                <li>Netherlands · +31 20 3695948</li>
              </ul>
            </div>
          </div>
          
          <div className="max-w-5xl mx-auto mt-12 pt-6 border-t border-black/10 text-xs text-black/60 text-center pb-8 md:pb-0">
            © 2026 GIIAVA Feed. All rights reserved.
          </div>
        </footer>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/85 backdrop-blur-xl border-t border-white/40 shadow-[0_-4px_20px_rgba(27,67,50,0.08)] pb-safe">
        <ul className="grid grid-cols-4">
          <li>
            <a className="flex flex-col items-center justify-center gap-1 py-2.5 text-muted-foreground hover:text-deep-forest transition-colors" href="#">
              <Droplet className="size-5" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">Aqua</span>
            </a>
          </li>
          <li>
            <a className="flex flex-col items-center justify-center gap-1 py-2.5 text-muted-foreground hover:text-deep-forest transition-colors" href="#">
              <Egg className="size-5" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">Poultry</span>
            </a>
          </li>
          <li>
            <a className="flex flex-col items-center justify-center gap-1 py-2.5 text-muted-foreground hover:text-deep-forest transition-colors" href="#">
              <Dog className="size-5" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">Dairy</span>
            </a>
          </li>
          <li>
            <a className="flex flex-col items-center justify-center gap-1 py-2.5 text-muted-foreground hover:text-deep-forest transition-colors" href="#">
              <Rat className="size-5" />
              <span className="text-[10px] font-semibold uppercase tracking-wider">Swine</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
}
