import { Calendar, MapPin, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const events = [
  {
    title: "BME Conclave 2026",
    date: "April 8-9, 2026",
    location: "Grand Hotel, Mumbai",
    description: "The flagship annual gathering of BME with government officials, industry leaders, and 600+ members. Policy discussions, networking, and the prestigious Dhaturatna Awards.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "BME-Cyclothon",
    date: "Monthly",
    location: "Mumbai & Regional Centers",
    description: "Promoting health and wellness among BME community members. A fun cycling event that brings together traders, brokers, and industry professionals for social responsibility.",
    image: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=1000",
  },
  {
    title: "BME Diwali Functions",
    date: "October-November 2026",
    location: "BME House, Mumbai & Zonal Chapters",
    description: "Celebration of the festival of lights with BME family. Networking events, cultural programs, and traditional festivities celebrating our industry community.",
    image: "https://images.unsplash.com/photo-1559027331-c89a0a6b769b?auto=format&fit=crop&q=80&w=1000",
  }
];

export default function Events() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Events & Exhibitions" 
        subtitle="Stay updated with our conclave, cyclothon, annual meetings, and networking events."
        backgroundImage="https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=2000"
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
              { title: "Copper Trading Meet", img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=600" },
              { title: "Zinc Conference", img: "https://images.unsplash.com/photo-1559027331-c89a0a6b769b?auto=format&fit=crop&q=80&w=600" },
              { title: "Industry Seminar", img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=600" },
              { title: "Members Gathering", img: "https://images.unsplash.com/photo-1495521821757-a1efb6729352?auto=format&fit=crop&q=80&w=600" },
              { title: "Metal Showcase", img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=600" },
              { title: "Trading Floor", img: "https://images.unsplash.com/photo-1447427788708-586f09866e43?auto=format&fit=crop&q=80&w=600" },
              { title: "Awards Ceremony", img: "https://images.unsplash.com/photo-1513828583688-c52646db42da?auto=format&fit=crop&q=80&w=600" },
              { title: "Regional Meet", img: "https://images.unsplash.com/photo-1559027331-c89a0a6b769b?auto=format&fit=crop&q=80&w=600" },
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
