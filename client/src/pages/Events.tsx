import { Calendar, MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "National Trade Fair 2026",
    date: "April 15-18, 2026",
    location: "Pragati Maidan, New Delhi",
    description: "The largest gathering of non-ferrous metal traders and industrial giants in Asia.",
    image: "https://images.unsplash.com/photo-1540575861501-7ad060e39fe1?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Technical Seminar: Copper Alloys",
    date: "May 10, 2026",
    location: "BME Conference Hall, Mumbai",
    description: "In association with Indian Copper Development Centre. Exploring advanced smelting techniques.",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "Zonal Chapter Meet: Gujarat",
    date: "June 05, 2026",
    location: "The Grand Bhagwati, Ahmedabad",
    description: "Expanding our pan-India presence with a regional focus on the Gujarat industrial belt.",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=1000",
  }
];

export default function Events() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Events & Exhibitions" 
        subtitle="Stay updated with our national trade fairs, technical seminars, and networking events."
        backgroundImage="https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=2000"
        category="Calendar"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-12">
            {events.map((event, i) => (
              <div key={i} className="group grid md:grid-cols-[1fr_2fr] gap-8 bg-muted/20 rounded-3xl overflow-hidden border border-border hover:shadow-xl transition-all">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                      <Calendar className="w-4 h-4" />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground text-sm">
                      <MapPin className="w-4 h-4" />
                      {event.location}
                    </div>
                  </div>
                  <h3 className="text-3xl font-serif font-bold mb-4 group-hover:text-primary transition-colors">{event.title}</h3>
                  <p className="text-muted-foreground mb-6 max-w-2xl leading-relaxed">
                    {event.description}
                  </p>
                  <Button variant="outline" className="w-fit rounded-full px-8 gap-2 hover:bg-primary hover:text-white transition-all">
                    View Details <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold">Past Highlights</h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-md">
                <img 
                  src={`https://images.unsplash.com/photo-${1511578314322 + i}-379afb476865?auto=format&fit=crop&q=80&w=600`} 
                  alt="Past event"
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
