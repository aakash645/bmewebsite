import PageHero from "@/components/PageHero";
import { Shield, Target, Trophy, Award, Calendar, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Import images
import bme4 from "@assets/bme4_1773052578114.jpeg";
import bme6 from "@assets/bme6_1773052578115.jpeg";
import bme7 from "@assets/bme7_1773052578116.jpeg";
import bme8 from "@assets/bme8_1773052578116.jpeg";

export default function Conclave() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="BME Conclave 2025" 
        subtitle="April 8-9, 2025 — The flagship annual gathering of the non-ferrous metals industry."
        backgroundImage="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000"
        category="Flagship Event"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight">
                Shaping the <span className="text-primary">Future</span> of Non-Ferrous Metals
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The BME Conclave is the most anticipated event in the industry calendar. Bringing together government officials, industry titans, and 725+ members for policy discussions, strategic insights, and networking opportunities.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex gap-4 p-4 bg-primary/5 rounded-xl border border-primary/20">
                  <Shield className="w-10 h-10 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Policy Advocacy</h4>
                    <p className="text-sm text-muted-foreground">Direct engagement with government bodies</p>
                  </div>
                </div>
                <div className="flex gap-4 p-4 bg-accent/5 rounded-xl border border-accent/20">
                  <Target className="w-10 h-10 text-accent shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground mb-1">Market Trends</h4>
                    <p className="text-sm text-muted-foreground">Global supply chain analysis</p>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-primary/10 rounded-2xl border-2 border-primary/30">
                <Calendar className="w-6 h-6 text-primary shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-foreground">April 8-9, 2025</h4>
                  <p className="text-sm text-muted-foreground">Mark your calendar for BME's premier annual event</p>
                </div>
              </div>

              <Button size="lg" className="bg-primary text-white rounded-full px-10 hover:bg-primary/90">Register for 2025 Conclave</Button>
            </div>

            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img 
                  src={bme4}
                  alt="Conclave 2026"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="absolute -bottom-6 -right-6 bg-white/95 backdrop-blur-md p-8 rounded-2xl shadow-2xl hidden md:block border-2 border-primary/20">
                <p className="text-4xl font-serif font-bold text-primary mb-1">93+</p>
                <p className="text-sm text-foreground font-semibold tracking-widest uppercase">Years of Impact</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dhaturatna Award Section */}
      <section className="py-24 bg-gradient-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <Trophy className="w-16 h-16 text-primary mx-auto mb-8" />
            <h2 className="text-4xl font-serif font-bold mb-4 text-white">Honouring Excellence: The Dhaturatna Award</h2>
            <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
              BME proudly confers the prestigious "Dhaturatna" award during the Conclave upon distinguished personalities for their immense contribution to the non-ferrous metals industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: "Lord Rajkumar Bagri", 
                title: "Former Chairman, London Metal Exchange",
                year: "2010",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400"
              },
              { 
                name: "Shri Anil Agarwal", 
                title: "Chairman, Vedanta Group",
                year: "2023",
                image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
              },
              { 
                name: "Shri Surendrabhai Parikh", 
                title: "Industry Pioneer",
                year: "2004",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400"
              },
            ].map((recipient, i) => (
              <Card key={i} className="bg-white/10 border-2 border-white/20 hover:border-primary hover:bg-white/15 transition-all overflow-hidden">
                <CardContent className="p-6">
                  <div className="relative mb-6 overflow-hidden rounded-2xl h-56">
                    <img 
                      src={recipient.image} 
                      alt={recipient.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-primary px-4 py-1 rounded-full">
                      <span className="text-white font-bold text-sm">{recipient.year}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="w-5 h-5 text-primary" />
                    <p className="font-serif font-bold text-lg text-white">{recipient.name}</p>
                  </div>
                  <p className="text-primary text-sm font-medium leading-relaxed">{recipient.title}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Past Conclaves Highlights */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold mb-4">Past Conclaves Highlights</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Relive the memorable moments from our recent conclaves showcasing industry excellence and collaboration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { 
                title: "Conclave 2024 - Grand Stage",
                description: "Record attendance with keynote speakers and industry leaders presenting strategic insights.",
                image: bme4
              },
              { 
                title: "Virtual Conclave 2024",
                description: "Innovative hybrid format bringing together global participants and regional representatives.",
                image: bme6
              },
              { 
                title: "Conclave 2024 Awards Ceremony",
                description: "Celebrating distinguished personalities honored for their contributions to the industry.",
                image: bme7
              },
              { 
                title: "Annual General Meeting",
                description: "Strategic planning and governance discussions with the executive board and members.",
                image: bme8
              },
            ].map((highlight, i) => (
              <Card key={i} className="group border-2 border-primary/10 hover:border-primary hover:shadow-2xl transition-all overflow-hidden">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={highlight.image} 
                    alt={highlight.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                </div>
                <CardContent className="p-6 relative z-10">
                  <h3 className="text-xl font-serif font-bold mb-2 text-foreground">{highlight.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{highlight.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
