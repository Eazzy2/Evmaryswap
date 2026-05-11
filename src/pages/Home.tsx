import { useState, useRef } from 'react';
import { 
  ArrowRight, 
  Search, 
  ShieldCheck, 
  Users, 
  Zap, 
  CheckCircle2, 
  Smartphone,
  Star,
  Package,
  Handshake
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'motion/react';

export default function Home() {
  const { signInWithGoogle, user } = useAuth();
  const heroRef = useRef<HTMLDivElement>(null);

  const scrollToHero = () => {
    heroRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col bg-background">
      {/* SaaS Landing / Split Layout Hero */}
      <section ref={heroRef} className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden bg-muted/30">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-16 items-center relative z-10 py-20 lg:py-0">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col text-left"
          >
            <div className="tag text-[12px] uppercase tracking-[2px] text-primary font-bold mb-6">
              The Trading Economy
            </div>
            <h1 className="hero-title text-7xl md:text-[88px] mb-8 leading-none text-foreground">
              Swap<br />
              Anything.<br />
              Instantly.
            </h1>
            <p className="text-xl text-muted-foreground/80 max-w-[420px] mb-10 leading-relaxed font-medium">
              The first decentralized marketplace for physical goods. Trade your gear for things you actually need, no currency required.
            </p>
            <div className="flex flex-wrap gap-4">
              {!user ? (
                <Button onClick={() => signInWithGoogle()} className="bg-primary hover:bg-primary/90 text-white px-10 h-16 rounded-xl font-bold text-lg shadow-[0_10px_25px_-5px_rgba(139,92,246,0.4)]">
                  Start Swapping
                </Button>
              ) : (
                <Link to="/list-item">
                  <Button className="bg-primary hover:bg-primary/90 text-white px-10 h-16 rounded-xl font-bold text-lg shadow-[0_10px_25px_-5px_rgba(139,92,246,0.4)]">
                    List an Item
                  </Button>
                </Link>
              )}
              <Link to="/explore">
                <Button variant="outline" className="bg-white/50 border-primary/20 hover:bg-white px-10 h-16 rounded-xl font-bold text-lg text-primary">
                  View Live Trades
                </Button>
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-6 text-[11px] uppercase tracking-widest text-muted-foreground/60 font-bold">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Free to join</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> No hidden fees</span>
            </div>
          </motion.div>

          {/* Right Preview Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:flex items-center justify-center"
          >
            <div className="trade-card w-[420px] glass p-8 rounded-[32px] relative shadow-2xl border-primary/10 overflow-hidden bg-white/80">
               {/* Abstract Background Elements */}
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full"></div>
               
               <div className="flex justify-between items-center mb-8 text-[11px] uppercase tracking-widest text-muted-foreground font-bold">
                  <div>Trade ID: #44921</div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 bg-primary rounded-full animate-pulse"></div>
                    Status: Negotiating
                  </div>
               </div>

               <div className="flex flex-col gap-4">
                  {/* Item 1 */}
                  <div className="flex items-center gap-5 p-5 bg-muted/50 rounded-2xl border border-primary/5 hover:border-primary/20 transition-colors cursor-default group">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-violet-400 to-fuchsia-500 overflow-hidden shadow-lg border border-white/20">
                      <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover opacity-90" alt="Item" />
                    </div>
                    <div>
                      <div className="text-sm font-bold mb-1 group-hover:text-primary transition-colors text-foreground">Vintage Camera L4</div>
                      <div className="text-[11px] text-muted-foreground font-medium">Offered by @alex_m</div>
                    </div>
                  </div>

                  {/* Swap Icon */}
                  <div className="self-center -my-3 h-12 w-12 bg-primary rounded-full flex items-center justify-center border-4 border-white z-10 shadow-lg">
                    <Handshake className="h-6 w-6 text-white" />
                  </div>

                  {/* Item 2 */}
                  <div className="flex items-center gap-5 p-5 bg-muted/50 rounded-2xl border border-primary/5 hover:border-primary/20 transition-colors cursor-default group">
                    <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600 overflow-hidden shadow-lg border border-white/20">
                      <img src="https://images.unsplash.com/photo-1580480055273-228ff538260b?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover opacity-90" alt="Item" />
                    </div>
                    <div>
                      <div className="text-sm font-bold mb-1 group-hover:text-primary transition-colors text-foreground">Herman Miller Chair</div>
                      <div className="text-[11px] text-muted-foreground font-medium uppercase tracking-tight">You receive</div>
                    </div>
                  </div>
               </div>

               <div className="mt-8 pt-8 border-t border-primary/10 grid grid-cols-2 gap-8">
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Trust Score</label>
                    <span className="text-2xl font-bold text-primary">99.2%</span>
                  </div>
                  <div className="flex flex-col">
                    <label className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold mb-1">Est. Value</label>
                    <span className="text-2xl font-bold text-primary">$1.2k</span>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 border-y border-muted bg-background">
        <div className="container mx-auto px-4 flex flex-wrap justify-center items-center gap-8 md:gap-24 opacity-50 hover:opacity-100 transition-opacity duration-500 text-muted-foreground">
           <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter"><Star className="h-5 w-5 fill-current text-primary" /> Trustpilot</div>
           <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter"><ShieldCheck className="h-5 w-5 text-primary" /> Verified Swaps</div>
           <div className="flex items-center gap-2 font-bold text-xl uppercase tracking-tighter"><Package className="h-5 w-5 text-primary" /> Worldwide</div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center text-center mb-20">
            <div className="tag text-[12px] uppercase tracking-[2px] text-primary font-bold mb-4">Process</div>
            <h2 className="text-[56px] hero-title mb-6 text-foreground">Trading made simple</h2>
            <p className="text-muted-foreground text-lg max-w-xl">Direct value exchange. No currency required, no price haggling.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Search, title: 'Browse', desc: 'Find unique gear in local areas or worldwide.' },
              { icon: Zap, title: 'Offer', desc: 'Propose a trade with one or more of your items.' },
              { icon: Handshake, title: 'Agree', desc: 'Chat and finalize the secure trade agreement.' },
              { icon: Package, title: 'Swap', desc: 'Ship your items and receive your new gear.' }
            ].map((step, i) => (
              <div key={i} className="flex flex-col p-8 bg-white border border-primary/5 rounded-[32px] shadow-sm hover:shadow-xl hover:border-primary/20 transition-all group">
                <div className="h-14 w-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                  <step.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold mb-4 tracking-tight text-foreground">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">{step.desc}</p>
                <div className="mt-auto text-[48px] font-black opacity-10 text-primary italic">0{i + 1}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section (The design mentioned stat-grid) */}
      <section className="py-24 border-b border-muted">
        <div className="container mx-auto px-4">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              <div>
                <span className="block text-4xl font-extrabold text-primary mb-2">12M+</span>
                <label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold">Successful Swaps</label>
              </div>
              <div>
                <span className="block text-4xl font-extrabold text-primary mb-2">$850M</span>
                <label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold">Value Exchanged</label>
              </div>
              <div>
                <span className="block text-4xl font-extrabold text-primary mb-2">180+</span>
                <label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold">Countries</label>
              </div>
              <div>
                <span className="block text-4xl font-extrabold text-primary mb-2">99.8%</span>
                <label className="text-[11px] uppercase tracking-widest text-muted-foreground font-bold">Trust Rating</label>
              </div>
           </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 relative overflow-hidden bg-background">
        <div className="absolute inset-0 bg-primary/5 blur-[150px] rounded-full translate-y-1/2"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="max-w-3xl mx-auto flex flex-col items-center">
            <h2 className="text-[64px] hero-title mb-8 leading-tight text-foreground">Join the future of exchange.</h2>
            <p className="text-xl text-muted-foreground mb-12">Building a community-driven economy that reduces waste and builds trust. Ready to find your first match?</p>
            <Button 
              size="lg" 
              onClick={scrollToHero}
              className="rounded-xl px-12 h-16 text-xl font-bold bg-primary hover:bg-primary/90 text-white shadow-[0_10px_30px_-5px_rgba(139,92,246,0.3)]"
            >
              Get Started Now <ArrowRight className="ml-3 h-6 w-6" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
