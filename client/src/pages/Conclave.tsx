import PageHero from "@/components/PageHero";
import { Shield, Target, Trophy, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Conclave() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Annual Conclave" 
        subtitle="A prestigious gathering of industry titans, policy makers, and pioneers in the non-ferrous metals sector."
        backgroundImage="https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=2000"
        category="Flagship Event"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                Shaping the <span className="text-gradient-copper">Future</span> of Non-Ferrous Metals
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The BME Annual Conclave is the most anticipated event in the industry calendar. It serves as a catalyst for innovation, collaboration, and strategic growth.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex gap-4">
                  <Shield className="w-10 h-10 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Policy Advocacy</h4>
                    <p className="text-sm text-muted-foreground">Direct engagement with state and central government bodies.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Target className="w-10 h-10 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold mb-1">Market Trends</h4>
                    <p className="text-sm text-muted-foreground">In-depth analysis of global supply chains and price dynamics.</p>
                  </div>
                </div>
              </div>

              <Button size="lg" className="bg-gradient-copper rounded-full px-10">Register for 2026 Conclave</Button>
            </div>

            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1540575861501-7ad060e39fe1?auto=format&fit=crop&q=80&w=1000" 
                alt="Conclave"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 glass-panel p-8 rounded-2xl hidden md:block">
                <p className="text-4xl font-serif font-bold text-white mb-1">90+</p>
                <p className="text-sm text-primary font-medium tracking-widest uppercase">Years of Impact</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dhaturatna Award Focus */}
      <section className="py-24 bg-gradient-navy text-white">
        <div className="container mx-auto px-4 md:px-6 text-center max-w-4xl">
          <Trophy className="w-16 h-16 text-primary mx-auto mb-8" />
          <h2 className="text-4xl font-serif font-bold mb-8">Honouring Excellence: The Dhaturatna Award</h2>
          <p className="text-xl text-white/80 leading-relaxed mb-12">
            BME proudly confers the prestigious “Dhaturatna” award during the conclave upon distinguished personalities for their immense contribution to the industry.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <p className="font-serif font-bold text-lg mb-2">Lord Rajkumar Bagri</p>
              <p className="text-xs text-primary uppercase">Former Chairman, LME (2010)</p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <p className="font-serif font-bold text-lg mb-2">Shri Anil Agarwal</p>
              <p className="text-xs text-primary uppercase">Chairman, Vedanta Group</p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <p className="font-serif font-bold text-lg mb-2">Shri Surendrabhai Parikh</p>
              <p className="text-xs text-primary uppercase">Industry Pioneer (2004)</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
