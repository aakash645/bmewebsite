import PageHero from "@/components/PageHero";
import { Target, Users, MapPin, Building, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Our Heritage" 
        subtitle="From a modest beginning in 1933 to a powerhouse of over 600 members across India."
        backgroundImage="https://images.unsplash.com/photo-1447427788708-586f09866e43?auto=format&fit=crop&q=80&w=2000"
        category="Our Legacy"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-foreground">A Legacy of Over 90 Years</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              The roots of BME stretch back to 1933. In that pivotal year, the organization was born with just 8 members under the leadership of Sheikh Gulamally Shamshuddin Tambawala.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              The 1955 amalgamation of the Metal Exchange Association and the Metal Traders' Association created the Bombay Metal Exchange Limited, envisioned as an embodiment of unity and growth.
            </p>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000" 
              alt="Metal Ingots Manufacturing"
              className="rounded-3xl shadow-2xl object-cover h-[450px] w-full"
            />
          </div>
        </div>

        <div className="bg-gradient-dark text-white rounded-3xl p-12 md:p-16 mb-24 relative overflow-hidden">
          <h3 className="text-center text-3xl font-serif mb-12">Our Numbers Speak</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold font-serif text-primary mb-2">600+</div>
              <div className="text-sm uppercase tracking-wider text-white/70">Members</div>
            </div>
            <div>
              <div className="text-5xl font-bold font-serif text-primary mb-2">65+</div>
              <div className="text-sm uppercase tracking-wider text-white/70">Brokers</div>
            </div>
            <div>
              <div className="text-5xl font-bold font-serif text-primary mb-2">90+</div>
              <div className="text-sm uppercase tracking-wider text-white/70">Years</div>
            </div>
            <div>
              <div className="text-5xl font-bold font-serif text-primary mb-2">4+</div>
              <div className="text-sm uppercase tracking-wider text-white/70">Zones</div>
            </div>
          </div>
        </div>

        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-3xl font-serif font-bold mb-4">Voice of the Industry</h3>
            <p className="text-muted-foreground">Strong representation at Central and State Government levels.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {['FICCI', 'ASSOCHAM', 'IMC', 'FAM'].map((org) => (
              <Card key={org} className="border-t-4 border-t-primary shadow-lg hover:-translate-y-1 transition-transform">
                <CardContent className="pt-6 text-center py-8">
                  <h4 className="text-2xl font-bold font-serif">{org}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
