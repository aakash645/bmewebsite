import { Calendar, MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "National Trade Fair 2026",
    date: "April 15-18, 2026",
    location: "Pragati Maidan, New Delhi",
    description: "The largest gathering of non-ferrous metal traders and industrial giants in Asia. Showcase your products, network with 600+ members, and explore market opportunities.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Technical Seminar: Copper Alloys",
    date: "May 10, 2026",
    location: "BME Conference Hall, Mumbai",
    description: "In association with Indian Copper Development Centre. Exploring advanced smelting techniques, quality control, and international standards for copper products.",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Zonal Chapter Meet: Gujarat",
    date: "June 05, 2026",
    location: "The Grand Bhagwati, Ahmedabad",
    description: "Expanding our pan-India presence with regional focus on the Gujarat industrial belt. Discuss regional challenges and opportunities in non-ferrous metals.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
  }
];

export default function Events() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Events & Exhibitions" 
        subtitle="Stay updated with our national trade fairs, technical seminars, and networking events."
        backgroundImage="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000"
        category="Calendar"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-12">
            {events.map((event, i) => (
              <div key={i} className="group grid md:grid-cols-[1fr_2fr] gap-8 bg-white rounded-3xl overflow-hidden border-2 border-primary/10 hover:border-primary hover:shadow-xl transition-all">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm bg-primary/10 px-3 py-1 rounded-full">
                      <Calendar className="w-4 h-4" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm bg-muted/50 px-3 py-1 rounded-full">
                      <MapPin className="w-4 h-4" />
                      {event.location}
                    </div>
                  </div>
                  <h3 className="text-3xl font-serif font-bold mb-4 group-hover:text-primary transition-colors">{event.title}</h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl leading-relaxed">
                    {event.description}
                  </p>
                  <Button className="w-fit rounded-full px-8 gap-2 bg-primary text-white hover:bg-primary/90">
                    View Details <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Past Highlights Gallery */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-2">Past Highlights</h2>
            <p className="text-muted-foreground text-lg">Visual memories from our successful events and exhibitions</p>
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { title: "Trade Fair 2025", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" },
              { title: "Copper Seminar", img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=600" },
              { title: "Awards Ceremony", img: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=600" },
              { title: "Industry Meet", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" },
              { title: "Exhibition 2024", img: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=600" },
              { title: "Member Gathering", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" },
              { title: "Zinc Conference", img: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=600" },
              { title: "Regional Meet", img: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=600" },
            ].map((item, i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-md group relative">
                <img 
                  src={item.img} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
