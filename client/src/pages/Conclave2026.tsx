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

      {/* HERO CTA SECTION */}
      <section className="py-6 md:py-8 bg-primary text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <p className="text-sm md:text-base font-semibold mb-4">Secure your registration for India's premier non-ferrous metals industry event</p>
          <a href="https://conclave.bme.in/" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-10 font-semibold">
              Register Now
            </Button>
          </a>
        </div>
      </section>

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
                title: "70+ Expo Stalls",
                description: "Featuring latest technologies, innovations, and services for the non-ferrous metals industry"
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
              <div className="space-y-2 mb-4">
                <p className="text-sm font-semibold text-primary text-center">Strategy • Technology • Global Positioning • Circularity</p>
              </div>
              <div className="space-y-6">
                {[
                  { time: "09:30 - 09:45", event: "Opening Remarks & BME Anthem", description: "Opening remarks by Amcee, BME Anthem & Corporate Video. Special opening cultural act by renowned artist" },
                  { time: "09:45 - 10:00", event: "Welcome Address", speaker: "Manish Jain – Vice President, BME", description: "BME Story | Industry Evolution | Conclave Objectives" },
                  { time: "10:00 - 11:30", event: "AI for Smart Manufacturing & Next-Gen Metals Business", speaker: "Keynote Speaker: Sanjeev Jain", description: "AI-driven efficiency | Predictive maintenance | Energy optimisation | Digital intelligence" },
                  { time: "11:30 - 11:40", event: "Strategic Address", speaker: "Mahendra Mehta – Sr VP, BME", description: "Vision 2030 | National Integration | Industry Roadmap" },
                  { time: "11:40 - 11:50", event: "Chairman's Address", description: "BME National Integration | Unified Industry voice | Policy initiatives | Roadmap to Vikasit Bharat 2047" },
                  { time: "11:50 - 12:00", event: "President's Address", speaker: "Shri Sushil R. Kothari", description: "Cluster development | Unified National Platform | Launch of BME Vision 2030" },
                  { time: "12:00 - 12:30", event: "Chief Guest & Guest of Honour Addresses", description: "Piyush Goyal | Anil Agarwal | G. Kishan Reddy | DPIIT Secretary | NITI Aayog Representative" },
                  { time: "12:30 - 01:00", event: "Expo Inauguration", description: "Official opening of 70+ industry expo stalls" },
                  { time: "01:00 - 02:00", event: "Lunch Break", description: "Networking opportunity" },
                  { time: "02:00 - 03:30", event: "Global CEOs Leadership Forum", speaker: "Moderator: Mahendra Mehta", description: "India's Non-Ferrous Metals: The Next Global Growth Story. Speakers: Sachin Gupta (Trafigura India), Mr. Furukawa (Marubeni India), CEO Glencore, Sanjay Mishra (Al Qaryan), Mayur Karmakar (ICA). Topics: Global trade flows | China+1 | Investment outlook | ESG | Supply chain realignment" },
                  { time: "03:30 - 04:15", event: "Copper & Aluminium – India's Expansion Blueprint", speaker: "Moderator: Abhineet Aggarwal", description: "Speakers: Sunita Roy (Kutch Copper), Rohit Pathak (Birla Copper), Puneet Khurana (Vedanta), CEO Jindal Aluminium. Focus: Capacity expansion | Value addition | Import substitution | Global competitiveness" },
                  { time: "04:15 - 05:00", event: "Fireside Chat – Industry Leaders", speaker: "Moderator: Sandeep Jain", description: "From Cycles to Champions. Participants: Inder Jaisinghani, Tribhuvan Kabra, Rajat Agrawal, D K Jain (Chairman Aggarwal Metals), Chairman KEI, Rikab Mehta (MD Mehta Group). Topics: Scaling Indian brands globally | Managing volatility | Manufacturing leadership" },
                  { time: "05:00 - 06:00", event: "Recycling the Future", speaker: "Moderator: Sandeep Vakharia", description: "Non-Ferrous Metals, E-Waste & India's Circular Commitment. Speakers: Rajat Aggarwal (Gravita), Mohan Aggarwal (Century), Kamlesh Jain (Jain Metal Recycling), Devendra Surana (Bhagyanagar India), Sanjay Mehta (MRAI), Anup Agnihotri (JNARDC), MEA Secretary, Mujtaba (BMR), Metco Dhaval, CPCB Chairman. Focus: Formalisation | EPR reforms | Organised recycling | Traceability | Circular economy" },
                  { time: "08:30 PM", event: "Awards Night & Gala Dinner", description: "Felicitations of Sponsors & Co-hosts at Hotel Shangri-La. Cocktail reception and gala dinner with entertainment" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-white border border-border hover:shadow-md transition-all">
                    <div className="flex flex-col items-center">
                      <Clock className="w-5 h-5 text-primary" />
                      <div className="w-px h-12 bg-primary/20 mt-2"></div>
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-sm font-semibold text-primary">{item.time}</p>
                      <h4 className="text-lg font-bold mt-1">{item.event}</h4>
                      {item.speaker && <p className="text-xs font-semibold text-primary mt-1">{item.speaker}</p>}
                      <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="day2" className="space-y-4">
              <div className="space-y-2 mb-4">
                <p className="text-sm font-semibold text-primary text-center">Downstream Growth • Finance • Integration • Policy</p>
              </div>
              <div className="space-y-6">
                {[
                  { time: "09:30 - 09:40", event: "Opening Remarks", speaker: "Jayesh Shah – Gujarat Zone President", description: "Regional perspectives on industry growth" },
                  { time: "09:40 - 09:50", event: "Opening Remarks", speaker: "South Zone President & East Zone President", description: "Cluster Development | National Integration" },
                  { time: "10:00 - 11:00", event: "Motivational Leadership Session", description: "Inspirational insights from industry veterans" },
                  { time: "11:15 - 12:15", event: "India's Downstream Growth – Manufacturing to Global Brands", speaker: "Moderator: Rajesh Aggarwal (Leebo Group)", description: "Speakers: D K Jain (Aggarwal Metals), Raghav Mittal (CEO Mettubes), Gopal Kabra, Apar Group Representative, Vishnu Aggarwal (NewIndia Group), Milan Mehta (Precision Wires). Focus: Value addition | Branding | OEM integration | Export readiness | Technology upgradation" },
                  { time: "12:15 - 01:15", event: "Hedging, Trade & Finance – The New Age Metals Business", description: "Speakers: Chitranjan Rege (Big Mint), Mrityunjay Jha (Zee Business), Bank Representative, NBFC/TReDS, Aurobindo Gyan. Focus: Commodity hedging | Structured trade finance | Digital metal book | MSME liquidity" },
                  { time: "01:15 - 02:00", event: "Lunch Break", description: "Networking and relaxation" },
                  { time: "02:00 - 03:00", event: "State Industrial Partnerships & MoU Signing", speaker: "Devendra Fadnavis (Invited), P. Velrasu (MIDC CEO), GIDC & RIICO Representatives, Invest India team", description: "Maharashtra Metal Hub | Cluster model | Policy support" },
                  { time: "03:00 - 04:00", event: "National Integration Roundtable & MoU Signing", description: "Participants: ALEMAI, BNF, BMR, LEAD Association, Ferro Alloys Association, Delhi Metals, ANMA, MRAI. Outcome: Formation of BME National Council" },
                  { time: "04:00 - 04:30", event: "DPIIT Policy Interaction", description: "Manufacturing incentives | Ease of doing business | Industry roadmap" },
                  { time: "04:30 - 05:30", event: "High Tea & Networking", description: "Parallel Breakout sessions: Lead Metals | Ferro Alloys | BIS | Base Metals (Zinc, Tin, Cobalt)" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-lg bg-white border border-border hover:shadow-md transition-all">
                    <div className="flex flex-col items-center">
                      <Clock className="w-5 h-5 text-primary" />
                      <div className="w-px h-12 bg-primary/20 mt-2"></div>
                    </div>
                    <div className="flex-1 pb-4">
                      <p className="text-sm font-semibold text-primary">{item.time}</p>
                      <h4 className="text-lg font-bold mt-1">{item.event}</h4>
                      {item.speaker && <p className="text-xs font-semibold text-primary mt-1">{item.speaker}</p>}
                      <p className="text-sm text-muted-foreground mt-2">{item.description}</p>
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
          <a href="https://conclave.bme.in/" target="_blank" rel="noopener noreferrer">
            <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-10 font-semibold">
              Register Now
            </Button>
          </a>
        </div>
      </section>
    </div>
  );
}
