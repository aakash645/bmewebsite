import PageHero from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Award, Briefcase, ChevronRight } from "lucide-react";

export default function Directors() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Board of Directors" 
        subtitle="The distinguished leaders guiding BME towards a sustainable and innovative future."
        backgroundImage="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000"
        category="Governance"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        {/* Commitment Section */}
        <div className="bg-gradient-navy text-white rounded-3xl p-10 md:p-16 mb-24 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -top-20 opacity-10">
            <Award className="w-96 h-96" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-3xl font-serif font-bold mb-6 text-primary">Commitment to Excellence</h3>
            <p className="text-lg leading-relaxed text-white/80 mb-8">
              Our directors uphold the ideals of our forebearers, ensuring that the Exchange remains at the forefront of innovation while honoring the traditions of the past.
            </p>
            <blockquote className="border-l-4 border-primary pl-6 py-2 italic font-serif text-2xl text-white/90">
              "The woods are lovely, dark and deep, But I have promises to keep, And miles to go before I sleep…"
            </blockquote>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { role: "Vice President", area: "Western Region" },
            { role: "Vice President", area: "Northern Region" },
            { role: "Secretary", area: "Administration" },
            { role: "Treasurer", area: "Finance" },
            { role: "Director", area: "Market Intelligence" },
            { role: "Director", area: "Policy Advocacy" },
          ].map((member, i) => (
            <Card key={i} className="group hover:shadow-2xl transition-all duration-300 border-none bg-muted/20 p-2">
              <CardContent className="p-8 bg-white rounded-2xl h-full">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Briefcase className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h4 className="text-xl font-bold font-serif mb-1">Office Bearer</h4>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <div className="flex items-center text-sm text-muted-foreground border-t pt-4">
                  <span className="flex-1 uppercase tracking-widest text-[10px] font-bold">{member.area}</span>
                  <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
