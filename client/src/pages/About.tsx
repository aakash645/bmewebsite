import PageHero from "@/components/PageHero";
import { Target, Users, MapPin, Building, Globe } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="About Us" 
        subtitle="Discover our heritage, growth, and commitment to the non-ferrous metals industry since 1933."
        backgroundImage="https://images.unsplash.com/photo-1518773920213-94c0343a41b2?auto=format&fit=crop&q=80&w=2000"
        category="Our Legacy"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        {/* History Section */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
          <div className="space-y-6">
            <h3 className="text-3xl font-serif font-bold text-foreground">Our Heritage: Over 90 Years</h3>
            <p className="text-muted-foreground leading-relaxed text-lg">
              The roots of the Bombay Metal Exchange Ltd. (BME) stretch back to the pre-independence era. In 1933, the organization was born with just 8 members.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              A pivotal moment in our history occurred in 1955 with the amalgamation of the Metal Exchange Association and the Metal Traders’ Association. This merger gave rise to the Bombay Metal Exchange Limited, envisioned by legendary industry leaders as an embodiment of unity and growth.
            </p>
          </div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
              alt="Corporate building"
              className="rounded-3xl shadow-2xl object-cover h-[450px] w-full"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-copper rounded-full mix-blend-multiply opacity-50 blur-2xl"></div>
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
              <Card key={org} className="border-t-4 border-t-primary shadow-lg hover:-translate-y-1 transition-transform text-center py-8">
                <CardContent>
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
