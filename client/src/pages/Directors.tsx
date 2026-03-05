import { Card, CardContent } from "@/components/ui/card";
import { Award, Briefcase, ChevronRight } from "lucide-react";

export default function Directors() {
  return (
    <div className="flex flex-col w-full pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Governance</h1>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Board of Directors</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Guided by visionary leaders carrying forward a legacy that began in 1933. Dedicated to maintaining BME’s position as the apex body of the trade.
          </p>
        </div>

        {/* Commitment Section */}
        <div className="bg-gradient-navy text-white rounded-3xl p-10 md:p-16 mb-20 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -top-20 opacity-10">
            <Award className="w-96 h-96" />
          </div>
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-3xl font-serif font-bold mb-6 text-primary">Commitment to Excellence</h3>
            <p className="text-lg leading-relaxed text-white/80 mb-8">
              Our directors uphold the ideals of our forebearers, ensuring that the Exchange remains at the forefront of innovation while honoring the traditions of the past.
            </p>
            <blockquote className="border-l-4 border-primary pl-6 py-2 italic font-serif text-xl text-white/90">
              "The woods are lovely, dark and deep,<br/>
              But I have promises to keep,<br/>
              And miles to go before I sleep…"
              <footer className="text-sm font-sans not-italic text-primary mt-4">— The Board’s pledge to growth.</footer>
            </blockquote>
          </div>
        </div>

        {/* Board Members Grid - Generic placeholders for a corporate site */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { role: "Vice President", area: "Western Region" },
            { role: "Vice President", area: "Northern Region" },
            { role: "Secretary", area: "Administration" },
            { role: "Treasurer", area: "Finance" },
            { role: "Director", area: "Market Intelligence" },
            { role: "Director", area: "Policy Advocacy" },
          ].map((member, i) => (
            <Card key={i} className="group hover:shadow-xl transition-all duration-300 border-none bg-muted/30">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <Briefcase className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h4 className="text-xl font-bold font-serif mb-1">Office Bearer</h4>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <div className="flex items-center text-sm text-muted-foreground border-t pt-4">
                  <span className="flex-1">{member.area}</span>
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
