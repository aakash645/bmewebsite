import PageHero from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, Users } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

// Import images
import sushilKothariImg from "@assets/Sushil_Kothari_F_1773049201801.jpg";
import rikabMehtaImg from "@assets/Rikab_Mehta_1_1773049201800.png";
import mahendraKMehtaImg from "@assets/mk_mehta_1773049438092.png";
import manishJainImg from "@assets/Manish_Jain_1773049201799.jpg";
import atulGoyalImg from "@assets/Atul_Goyal_1773049201794.png";
import alpeshMunotImg from "@assets/alpesh_munot_1773049201793.png";
import mihirParaikhImg from "@assets/Mihir_Parikh_ai-removebg-preview_1773049201800.png";
import sandeepJainImg from "@assets/sandeep_Jain_1773049201801.png";
import abhineetAggarwalImg from "@assets/Abhineet_Aggarwal_F_1773049201792.png";
import amitSangaiImg from "@assets/Amieet_Sangai_1773049201794.png";
import gautamParoliaImg from "@assets/Gautam_Parolia_1773049201798.jpg";
import gautamJainImg from "@assets/GaUTAM_jAIN_1773049201797.jpg";
import chiragMajithiaImg from "@assets/Chirag_Majithia_2_1773049201795.jpg";
import akashShahImg from "@assets/aKASH_sHAH_1773049201793.jpg";

export default function About() {
  const officeBarers = [
    { name: "Shri Sushil R. Kothari", role: "President", image: sushilKothariImg },
    { name: "Shri Rikab V. Mehta", role: "Chairman Emeritus", image: rikabMehtaImg },
    { name: "Shri Mahendra K. Mehta", role: "Sr. Vice President", image: mahendraKMehtaImg },
    { name: "Shri Manish P. Jain", role: "Vice President", image: manishJainImg },
    { name: "Shri Atul L. Goyal", role: "Hon. Secretary / Director", image: atulGoyalImg },
    { name: "Shri Alpesh P. Munot", role: "Treasurer / Director", image: alpeshMunotImg },
    { name: "Shri Mihir R. Parikh", role: "Hon. Jt. Secretary / Director", image: mihirParaikhImg },
    { name: "Shri Sandeep T. Jain", role: "Imm. Past President / Director", image: sandeepJainImg },
  ];

  const directors = [
    { name: "Shri Hemant K. Parekh", role: "Past President / Director", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" },
    { name: "Shri Abhineet V. Aggarwal", role: "Director", image: abhineetAggarwalImg },
    { name: "Shri Amit R. Sangai", role: "Director", image: amitSangaiImg },
    { name: "Shri Gautam P. Parolia", role: "Director", image: gautamParoliaImg },
    { name: "Shri Gautam N. Jain", role: "Director", image: gautamJainImg },
    { name: "Shri Chirag D. Majithia", role: "Director", image: chiragMajithiaImg },
    { name: "Shri Akash S. Shah", role: "Director", image: akashShahImg },
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="About Us" 
        subtitle="Heritage, Leadership & Vision of Bombay Metal Exchange Ltd."
        backgroundImage="https://images.unsplash.com/photo-1447427788708-586f09866e43?auto=format&fit=crop&q=80&w=2000"
        category="Our Journey"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        <Tabs defaultValue="heritage" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="grid w-full max-w-3xl grid-cols-4 bg-muted/50 p-2 rounded-2xl">
              <TabsTrigger value="heritage" className="rounded-lg">Heritage</TabsTrigger>
              <TabsTrigger value="president" className="rounded-lg">President</TabsTrigger>
              <TabsTrigger value="chairman" className="rounded-lg">Chairman</TabsTrigger>
              <TabsTrigger value="board" className="rounded-lg">Board</TabsTrigger>
            </TabsList>
          </div>

          {/* HERITAGE TAB */}
          <TabsContent value="heritage" className="mt-0 space-y-12">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h3 className="text-3xl font-serif font-bold text-foreground">A Legacy of Over 90 Years</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  The roots of BME stretch back to 1933. In that pivotal year, the organization was born with just 8 members under the leadership of Sheikh Gulamally Shamshuddin Tambawala.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  The 1955 amalgamation of the Metal Exchange Association and the Metal Traders' Association created the Bombay Metal Exchange Limited, envisioned as an embodiment of unity and growth.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Today, BME stands as the apex body of non-ferrous metals trade with 600+ members, setting benchmark prices and advocating for industry interests at national levels.
                </p>
              </div>
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=1000" 
                  alt="Metal Ingots Manufacturing"
                  className="rounded-3xl shadow-2xl object-cover h-[450px] w-full"
                />
              </div>
            </div>

            <div className="bg-gradient-dark text-white rounded-3xl p-12 md:p-16 relative overflow-hidden">
              <h3 className="text-center text-3xl font-serif mb-12">Our Numbers Speak</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-5xl font-bold font-serif text-primary mb-2">600+</div>
                  <div className="text-sm uppercase tracking-wider text-white/70">Members</div>
                </div>
                <div>
                  <div className="text-5xl font-bold font-serif text-primary mb-2">65+</div>
                  <div className="text-sm uppercase tracking-wider text-white/70">Brokers</div>
                </div>
                <div>
                  <div className="text-5xl font-bold font-serif text-primary mb-2">90+</div>
                  <div className="text-sm uppercase tracking-wider text-white/70">Years</div>
                </div>
                <div>
                  <div className="text-5xl font-bold font-serif text-primary mb-2">4+</div>
                  <div className="text-sm uppercase tracking-wider text-white/70">Zones</div>
                </div>
              </div>
            </div>

            <div>
              <div className="text-center max-w-2xl mx-auto mb-16">
                <h3 className="text-3xl font-serif font-bold mb-4">Voice of the Industry</h3>
                <p className="text-muted-foreground">Strong representation at Central and State Government levels.</p>
              </div>
              <div className="grid md:grid-cols-4 gap-6">
                {['FICCI', 'ASSOCHAM', 'IMC', 'FAM'].map((org) => (
                  <Card key={org} className="border-t-4 border-t-primary shadow-lg hover:-translate-y-1 transition-transform">
                    <CardContent className="pt-6 text-center py-8">
                      <h4 className="text-2xl font-bold font-serif">{org}</h4>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* PRESIDENT TAB */}
          <TabsContent value="president" className="mt-0">
            <div className="max-w-5xl mx-auto">
              <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border-2 border-primary/10">
                <div className="grid md:grid-cols-[1fr_2fr]">
                  <div className="bg-gradient-to-b from-primary/10 to-primary/5 relative overflow-hidden">
                    <img 
                      src={sushilKothariImg}
                      alt="Shri Sushil R. Kothari"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 text-white">
                      <h3 className="text-3xl font-serif font-bold mb-1">Shri Sushil R. Kothari</h3>
                      <p className="text-primary font-semibold text-lg">President, BME Ltd.</p>
                      <p className="text-white/70 text-sm mt-2">Leading BME Towards Excellence</p>
                    </div>
                  </div>

                  <div className="p-10 md:p-16 flex flex-col justify-center relative">
                    <Quote className="absolute top-10 right-10 w-24 h-24 text-muted/20 -z-10" />
                    <h3 className="text-2xl font-serif font-bold mb-8 text-primary italic leading-relaxed">
                      "As we navigate unprecedented global change, our role has never been more vital to the nation's economic growth."
                    </h3>
                    
                    <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                      <p>
                        It is a profound honor to serve as the President of the Bombay Metal Exchange Ltd., an institution that has stood as a pillar for over 90 years in the non-ferrous metals industry.
                      </p>
                      <p>
                        Since our humble beginnings in 1933, BME has evolved into a national powerhouse representing over 600 members across India, setting benchmark prices and advocating for industry interests.
                      </p>
                      <div className="pt-4 border-t border-border">
                        <p className="font-semibold text-foreground mb-3">Our Strategic Vision for 2026:</p>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-3">
                            <span className="text-primary font-bold">•</span>
                            <span>National Integration across all four regional zones</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-primary font-bold">•</span>
                            <span>Digital Transformation for real-time market services</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-primary font-bold">•</span>
                            <span>Policy Advocacy on tariffs, GST, and trade matters</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* CHAIRMAN TAB */}
          <TabsContent value="chairman" className="mt-0">
            <div className="max-w-5xl mx-auto">
              <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border-2 border-primary/10">
                <div className="grid md:grid-cols-[1fr_2fr]">
                  <div className="bg-gradient-to-b from-primary/10 to-primary/5 relative overflow-hidden">
                    <img 
                      src={rikabMehtaImg}
                      alt="Shri Rikab V. Mehta"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
                    <div className="absolute bottom-8 left-8 text-white">
                      <h3 className="text-3xl font-serif font-bold mb-1">Shri Rikab V. Mehta</h3>
                      <p className="text-primary font-semibold text-lg">Chairman Emeritus, BME Ltd.</p>
                      <p className="text-white/70 text-sm mt-2">Visionary Builder of BME</p>
                    </div>
                  </div>

                  <div className="p-10 md:p-16 flex flex-col justify-center relative">
                    <Quote className="absolute top-10 right-10 w-24 h-24 text-muted/20 -z-10" />
                    <h3 className="text-2xl font-serif font-bold mb-8 text-primary italic leading-relaxed">
                      "BME's strength lies in its unity and commitment to the collective prosperity of all stakeholders."
                    </h3>
                    
                    <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                      <p>
                        As Chairman Emeritus, it is with great satisfaction that I reflect on BME's remarkable journey and the exceptional leadership that has guided our organization through various economic cycles.
                      </p>
                      <p>
                        The consolidation of regional exchanges in 1955 into one unified body was a visionary move that created the strongest voice for the non-ferrous metals industry in India. Today, that vision continues to bear fruit.
                      </p>
                      <div className="pt-4 border-t border-border">
                        <p className="font-semibold text-foreground mb-3">Focus Areas for Continued Growth:</p>
                        <ul className="space-y-2">
                          <li className="flex items-start gap-3">
                            <span className="text-primary font-bold">•</span>
                            <span>Strengthening commodity trading infrastructure</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-primary font-bold">•</span>
                            <span>Enhancing member support and capacity building</span>
                          </li>
                          <li className="flex items-start gap-3">
                            <span className="text-primary font-bold">•</span>
                            <span>Maintaining industry benchmark standards</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          {/* BOARD TAB */}
          <TabsContent value="board" className="mt-0 space-y-12">
            <div className="bg-gradient-dark text-white rounded-3xl p-10 md:p-16 shadow-2xl relative overflow-hidden">
              <div className="relative z-10 max-w-3xl">
                <h3 className="text-3xl font-serif font-bold mb-6 text-primary">Our Board of Directors</h3>
                <p className="text-lg leading-relaxed text-white/80">
                  Our board members uphold the ideals of BME's forebearers, ensuring we remain at the forefront of innovation while honoring over 90 years of tradition and excellence in the non-ferrous metals industry.
                </p>
              </div>
            </div>

            {/* Office Bearers */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-12 text-center">Office Bearers</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {officeBarers.map((member, i) => (
                  <Card key={i} className="group border-none shadow-lg hover:shadow-xl transition-all overflow-hidden bg-white">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-4 text-center">
                      <h4 className="text-sm font-serif font-bold text-foreground mb-1 line-clamp-2">{member.name}</h4>
                      <p className="text-xs text-primary font-semibold">{member.role}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Board Directors */}
            <div>
              <h3 className="text-3xl font-serif font-bold mb-12 text-center">Board Directors</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {directors.map((member, i) => (
                  <Card key={i} className="group border-none shadow-lg hover:shadow-xl transition-all overflow-hidden bg-white">
                    <div className="aspect-[3/4] overflow-hidden">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <CardContent className="p-4 text-center">
                      <h4 className="text-sm font-serif font-bold text-foreground mb-1 line-clamp-2">{member.name}</h4>
                      <p className="text-xs text-accent font-semibold">{member.role}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
