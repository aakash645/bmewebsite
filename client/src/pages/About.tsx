import { Target, Users, MapPin, Building, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="flex flex-col w-full pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">About BME</h1>
          <h2 className="text-5xl font-serif font-bold mb-6">Our Heritage:<br/>A Legacy of Over 90 Years</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            From a modest beginning with just 8 members in 1933, to becoming the cornerstone of the non-ferrous metals industry in India.
          </p>
        </div>

        {/* History Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-foreground">The Origins</h3>
            <p className="text-muted-foreground leading-relaxed">
              The roots of the Bombay Metal Exchange Ltd. (BME) stretch back to the pre-independence era. In 1933, the organization was born as the Metal Exchange Association under the dynamic leadership of our founder President, the late Sheikh Gulamally Shamshuddin Tambawala.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              A pivotal moment in our history occurred in 1955 with the amalgamation of the Metal Exchange Association and the Metal Traders’ Association. This merger gave rise to the Bombay Metal Exchange Limited, envisioned by legendary industry leaders as an embodiment of unity and growth.
            </p>
          </div>
          <div className="relative">
            {/* Unsplash vintage architecture or industrial image */}
            <img 
              src="https://pixabay.com/get/gef51f415ebf013e6c62fb0d958a95c58838ef80cd18ca80efb2b226a63d8c7ace8c08b44109cc6a76565717908fc9cbd9a4268b15b916783d60445a13279665e_1280.jpg" 
              alt="Vintage industrial architecture"
              className="rounded-2xl shadow-2xl object-cover h-[400px] w-full"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-copper rounded-full mix-blend-multiply opacity-50 blur-2xl"></div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="bg-gradient-navy rounded-3xl p-12 text-white mb-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl"></div>
          <h3 className="text-center text-2xl font-serif mb-12">Our Numbers Speak</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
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
              <div className="text-sm uppercase tracking-wider text-white/70">Years Experience</div>
            </div>
            <div>
              <div className="text-5xl font-bold font-serif text-primary mb-2">5+</div>
              <div className="text-sm uppercase tracking-wider text-white/70">Zonal Chapters</div>
            </div>
          </div>
        </div>

        {/* Voice of Industry */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h3 className="text-3xl font-serif font-bold mb-4">The Voice of the Industry</h3>
            <p className="text-muted-foreground">We actively participate in and place grievances before key organizations at Central and State levels.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {['FICCI', 'ASSOCHAM', 'IMC', 'FAM'].map((org) => (
              <Card key={org} className="border-t-4 border-t-primary shadow-lg hover:-translate-y-1 transition-transform text-center py-6">
                <CardContent className="pt-6">
                  <h4 className="text-xl font-bold font-serif">{org}</h4>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Future Outlook */}
        <div className="grid md:grid-cols-2 gap-12 bg-muted/40 p-12 rounded-3xl">
          <div>
            <h3 className="text-3xl font-serif font-bold mb-6">Future Outlook</h3>
            <p className="text-muted-foreground mb-8">
              As we move forward, BME is committed to evolving with technological advances to better serve the global trade landscape.
            </p>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <Target className="text-primary w-6 h-6 shrink-0" />
                <div>
                  <h5 className="font-bold">Upgrading Digital Services</h5>
                  <p className="text-sm text-muted-foreground">Enhancing efficiency for members and brokers nationwide.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <Building className="text-primary w-6 h-6 shrink-0" />
                <div>
                  <h5 className="font-bold">Modern Knowledge Hub</h5>
                  <p className="text-sm text-muted-foreground">Establishing an international-standard reference library.</p>
                </div>
              </li>
            </ul>
          </div>
          <div className="bg-gradient-copper rounded-2xl p-8 text-white flex flex-col justify-center">
            <h3 className="text-2xl font-serif font-bold mb-4">Social Responsibility</h3>
            <p className="text-white/90 leading-relaxed">
              We believe in giving back to the community that has supported our growth. The Bombay Metal Exchange Charitable Trust is dedicated to rendering medical, educational, and social services to the needy and deserving sections of society.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
