import PageHero from "@/components/PageHero";
import { CheckCircle2, Building2, UserPlus, FileCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function Membership() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Become a Member" 
        subtitle="Join the most influential network of non-ferrous metal traders and industries in India."
        backgroundImage="https://images.unsplash.com/photo-1600880210830-80b41c6666c6?auto=format&fit=crop&q=80&w=2000"
        category="Join BME"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="space-y-8">
              <h2 className="text-4xl font-serif font-bold">Why Join BME?</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Membership with Bombay Metal Exchange Ltd. offers unparalleled access to market intelligence, government representation, and a nationwide network of industry leaders.
              </p>
              <ul className="space-y-4">
                {[
                  "Access to Benchmark Pricing for Copper & Zinc",
                  "Representation in FICCI, ASSOCHAM, and IMC",
                  "Arbitration & Mediation services for trade disputes",
                  "Invitation to National & International Trade Fairs",
                  "Real-time updates via BME Mobile App",
                ].map((benefit, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary" />
                    <span className="font-medium">{benefit}</span>
                  </li>
                ))}
              </ul>
              <Button size="lg" className="bg-gradient-copper rounded-full px-10">Download Application Form</Button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <Card className="bg-muted/30 border-none p-6 text-center">
                  <Building2 className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h4 className="font-bold">Industries</h4>
                </Card>
                <Card className="bg-primary/10 border-none p-6 text-center">
                  <UserPlus className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h4 className="font-bold">Traders</h4>
                </Card>
              </div>
              <div className="space-y-4">
                <Card className="bg-primary/10 border-none p-6 text-center">
                  <FileCheck className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h4 className="font-bold">Brokers</h4>
                </Card>
                <Card className="bg-muted/30 border-none p-6 text-center">
                  <Globe className="w-10 h-10 text-primary mx-auto mb-4" />
                  <h4 className="font-bold">Exporters</h4>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
