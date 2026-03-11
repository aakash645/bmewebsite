import PageHero from "@/components/PageHero";
import { MapPin, Users, Clock, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import copperMetalImg from "@assets/Moffatt-Scrap-Iron-Metal-Campbellville-non-ferrous_1773218278459.jpg";

export default function Conclave2026() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="BME Conclave 2026" 
        subtitle="Connect • Collaborate • Elevate — April 8-9, 2026 at Bharat Mandapam, New Delhi"
        backgroundImage={copperMetalImg}
        category="Flagship Event"
      />

      {/* ABOUT SECTION */}
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8 text-center">
              About the Conclave
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              The BME Conclave 2026 is the flagship national gathering of India's non-ferrous metal industry, hosted by Bombay Metal Exchange Ltd.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Bringing together traders, importers, exporters, manufacturers, recyclers, policymakers, and industry leaders, this two-day conclave will serve as a strategic platform to discuss market trends, policy reforms, global trade dynamics, and the future of India's metal sector.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mt-6">
              Under the theme "Connect • Collaborate • Elevate", the Conclave aims to foster meaningful partnerships, drive policy dialogue, and strengthen industry integration across regions.
            </p>
          </div>
        </div>
      </section>

      {/* WHAT TO EXPECT */}
      <section className="py-12 md:py-24 bg-white/50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-16 text-center">
            What to <span className="text-primary">Expect</span>?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: Sparkles,
                title: "30+ Expo Stalls",
                description: "Featuring latest technologies, innovations, and services for the metal industry"
              },
              {
                icon: Users,
                title: "Networking Opportunities",
                description: "Meet top leaders, professionals, and innovators in the metal industry."
              },
              {
                icon: Clock,
                title: "Entertainment & Gala Dinner",
                description: "Relax, unwind, and build personal connections with entertainment and a grand dinner"
              },
              {
                icon: Sparkles,
                title: "Seminars & Panel Discussions",
                description: "Learn from industry experts on key issues, trends, and future outlook"
              }
            ].map((item, i) => (
              <Card key={i} className="border-none shadow-lg hover:shadow-xl transition-all bg-white">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg md:text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-sm md:text-base text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* AGENDA TABS */}
      <section className="py-12 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-16 text-center">
            Conclave <span className="text-primary">Agenda</span>
          </h2>

          <Tabs defaultValue="day1" className="w-full max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2 mb-12">
              <TabsTrigger value="day1" className="text-base sm:text-lg">Day 1 - April 8</TabsTrigger>
              <TabsTrigger value="day2" className="text-base sm:text-lg">Day 2 - April 9</TabsTrigger>
            </TabsList>

            <TabsContent value="day1" className="space-y-4">
              <div className="space-y-6">
                {[
                  { time: "09:00 AM - 10:00 AM", event: "Registration & Welcome Breakfast", description: "Meet fellow industry members" },
                  { time: "10:30 AM - 12:00 PM", event: "Inaugural Session", description: "Opening remarks from industry leaders and government officials" },
                  { time: "12:15 PM - 01:15 PM", event: "Panel Discussion: Market Trends", description: "Copper, Zinc, and Aluminum market outlook for 2026" },
                  { time: "01:15 PM - 02:30 PM", event: "Lunch Break", description: "Networking opportunity" },
                  { time: "02:30 PM - 04:00 PM", event: "Expo Stalls & Interactions", description: "Visit and interact with industry partners" },
                  { time: "04:00 PM - 05:30 PM", event: "Seminar: Policy & Regulations", description: "Key changes and opportunities in the sector" },
                  { time: "06:00 PM onwards", event: "Welcome Dinner & Entertainment", description: "Networking dinner with cultural performances" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-white border border-border hover:shadow-md transition-all">
                    <div className="flex flex-col items-center">
                      <Clock className="w-5 h-5 text-primary" />
                      <div className="w-px h-12 bg-primary/20 mt-2"></div>
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-sm font-semibold text-primary">{item.time}</p>
                      <h4 className="text-lg font-bold mt-1">{item.event}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="day2" className="space-y-4">
              <div className="space-y-6">
                {[
                  { time: "09:00 AM - 09:30 AM", event: "Day 2 Welcome & Coffee", description: "Start your morning with networking" },
                  { time: "09:30 AM - 11:00 AM", event: "Panel Discussion: Global Trade", description: "International markets, tariffs, and trade agreements" },
                  { time: "11:15 AM - 12:30 PM", event: "Seminar: Sustainability & Recycling", description: "Green initiatives and circular economy practices" },
                  { time: "12:30 PM - 01:30 PM", event: "Lunch Break", description: "Networking and relaxation" },
                  { time: "01:30 PM - 03:00 PM", event: "Industry Roundtable Discussions", description: "Interactive sessions on key challenges and solutions" },
                  { time: "03:15 PM - 04:15 PM", event: "Expo Stalls & Networking", description: "Final opportunities to connect with exhibitors" },
                  { time: "04:30 PM - 05:00 PM", event: "Closing Ceremony", description: "Key takeaways and announcement of next year's venue" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-white border border-border hover:shadow-md transition-all">
                    <div className="flex flex-col items-center">
                      <Clock className="w-5 h-5 text-primary" />
                      <div className="w-px h-12 bg-primary/20 mt-2"></div>
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-sm font-semibold text-primary">{item.time}</p>
                      <h4 className="text-lg font-bold mt-1">{item.event}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* VENUE SECTION */}
      <section className="py-12 md:py-24 bg-white/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-12 text-center">
              Venue <span className="text-primary">Details</span>
            </h2>

            <Card className="border-2 border-primary/20 bg-white">
              <CardContent className="p-8 md:p-12">
                <div className="flex items-start gap-4 mb-6">
                  <MapPin className="w-8 h-8 text-primary shrink-0 mt-1" />
                  <div>
                    <h3 className="text-2xl font-bold">Bharat Mandapam</h3>
                    <p className="text-muted-foreground">New Delhi, India</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  <div>
                    <h4 className="font-bold text-lg mb-3">About the Venue</h4>
                    <p className="text-muted-foreground">
                      Bharat Mandapam is one of India's premier international convention centers, featuring world-class facilities, multiple halls, and state-of-the-art technology for hosting large-scale conferences and exhibitions.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-3">Accessibility</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      <li>✓ Easy access via Delhi Metro</li>
                      <li>✓ Ample parking facilities</li>
                      <li>✓ Accessible restrooms</li>
                      <li>✓ On-site dining options</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-12 md:py-24 bg-gradient-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Ready to Connect?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Secure your spot at India's premier non-ferrous metals industry gathering. Register now to access exclusive networking opportunities and industry insights.
          </p>
          <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-10 font-semibold">
            Register Now
          </Button>
        </div>
      </section>
    </div>
  );
}
