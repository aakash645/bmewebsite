import PageHero from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Mail, Linkedin } from "lucide-react";

const teamMembers = [
  {
    name: "Hemant Parikh",
    role: "President",
    category: "Office Bearer",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Sanjay Shah",
    role: "Vice President",
    category: "Office Bearer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Rajesh Kothari",
    role: "Secretary",
    category: "Office Bearer",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Anil Agarwal",
    role: "Managing Director",
    category: "Board Member",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Sushil Mehta",
    role: "Executive Director",
    category: "Board Member",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Prakash Jain",
    role: "Regional Director",
    category: "Board Member",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
  }
];

export default function Team() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Our Team" 
        subtitle="Meet the visionary leaders and dedicated professionals driving the BME legacy forward."
        backgroundImage="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
        category="Leadership"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Governance</h2>
            <h3 className="text-4xl font-serif font-bold">Office Bearers</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
            {teamMembers.slice(0, 3).map((member, i) => (
              <Card key={i} className="group overflow-hidden border-none shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="aspect-[4/5] overflow-hidden relative">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60"></div>
                  <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center text-white opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 transition-transform">
                    <div className="flex gap-4">
                      <Mail className="w-5 h-5 cursor-pointer hover:text-primary" />
                      <Linkedin className="w-5 h-5 cursor-pointer hover:text-primary" />
                    </div>
                  </div>
                </div>
                <CardContent className="p-8 text-center">
                  <h4 className="text-2xl font-serif font-bold mb-1">{member.name}</h4>
                  <p className="text-primary font-medium">{member.role}</p>
                  <p className="text-xs text-muted-foreground uppercase tracking-widest mt-4">{member.category}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mb-16">
            <h3 className="text-4xl font-serif font-bold">Board of Directors</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.slice(3).map((member, i) => (
              <Card key={i} className="group border-none bg-muted/30 hover:bg-muted/50 transition-colors">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden shrink-0 border-2 border-primary/20">
                    <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-xl font-serif font-bold">{member.name}</h4>
                    <p className="text-sm text-primary font-medium">{member.role}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-2">{member.category}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
