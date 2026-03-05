import { Box, Layers, Settings, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Products() {
  return (
    <div className="flex flex-col w-full pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Portfolio</h1>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Products & Services</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Providing the raw materials essential for national growth and the professional services required to navigate a globalized market.
          </p>
        </div>

        {/* Products Tabs */}
        <div className="mb-24">
          <Tabs defaultValue="base" className="w-full">
            <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 max-w-3xl mx-auto mb-12 h-auto p-2 bg-muted/50 rounded-2xl">
              <TabsTrigger value="base" className="py-3 text-lg data-[state=active]:bg-white data-[state=active]:shadow-md rounded-xl font-serif">Base Metals</TabsTrigger>
              <TabsTrigger value="minor" className="py-3 text-lg data-[state=active]:bg-white data-[state=active]:shadow-md rounded-xl font-serif">Minor Metals</TabsTrigger>
              <TabsTrigger value="scrap" className="py-3 text-lg data-[state=active]:bg-white data-[state=active]:shadow-md rounded-xl font-serif">Scrap & Alloys</TabsTrigger>
            </TabsList>
            
            <TabsContent value="base" className="mt-0">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {['Copper (Sheets, Rods, Billets)', 'Aluminium (Sheets, Ingots)', 'Zinc (Ingots)', 'Lead (Ingots)', 'Nickel (Cathodes)', 'Tin (High-grade)'].map((metal) => (
                  <Card key={metal} className="border border-border/50 hover:border-primary/50 hover:shadow-lg transition-all">
                    <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                      <Box className="w-10 h-10 text-primary" />
                      <h4 className="font-bold font-serif text-lg">{metal.split('(')[0]}</h4>
                      <p className="text-sm text-muted-foreground">{metal.includes('(') ? `(${metal.split('(')[1]}` : ''}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="minor" className="mt-0">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {['Antimony', 'Cadmium', 'Cobalt', 'Manganese', 'Magnesium', 'Silicon'].map((metal) => (
                  <Card key={metal} className="border border-border/50 hover:border-primary/50 hover:shadow-lg transition-all bg-gradient-to-b from-white to-muted/20">
                    <CardContent className="p-8 flex flex-col items-center text-center gap-4">
                      <Layers className="w-8 h-8 text-muted-foreground" />
                      <h4 className="font-bold font-serif text-xl">{metal}</h4>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="scrap" className="mt-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
                {['Brass Scrap', 'Brass Sheets'].map((metal) => (
                  <Card key={metal} className="border-2 border-dashed border-muted-foreground/20 hover:border-primary/50 transition-all">
                    <CardContent className="p-10 flex items-center justify-between">
                      <h4 className="font-bold font-serif text-2xl">{metal}</h4>
                      <ArrowRight className="text-primary w-6 h-6" />
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Services Accordion */}
        <div className="bg-gradient-navy text-white rounded-3xl p-8 md:p-16">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="md:w-1/3">
              <Settings className="w-12 h-12 text-primary mb-6" />
              <h3 className="text-3xl font-serif font-bold mb-4">BME Services</h3>
              <p className="text-white/70">
                Designed to empower our members with intelligence, advocacy, and professional support in a complex market.
              </p>
            </div>
            
            <div className="md:w-2/3 w-full">
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1" className="border-white/10">
                  <AccordionTrigger className="text-xl font-serif hover:text-primary transition-colors">1. Market Intelligence & Pricing</AccordionTrigger>
                  <AccordionContent className="text-white/70 text-base leading-relaxed">
                    <strong>Benchmark Pricing:</strong> BME declares benchmark prices for Copper and Zinc, accepted by trade interests across India.<br/><br/>
                    <strong>Regular Circulations:</strong> Members receive daily price updates for Base and Minor metals via digital channels.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2" className="border-white/10">
                  <AccordionTrigger className="text-xl font-serif hover:text-primary transition-colors">2. Advocacy & Representation</AccordionTrigger>
                  <AccordionContent className="text-white/70 text-base leading-relaxed">
                    Exclusive representation at Central and State Government levels regarding FTA, GST, and BIS. Powerful presence in FICCI, ASSOCHAM, and IMC.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3" className="border-white/10">
                  <AccordionTrigger className="text-xl font-serif hover:text-primary transition-colors">3. Dispute Resolution</AccordionTrigger>
                  <AccordionContent className="text-white/70 text-base leading-relaxed">
                    We provide a trusted platform for the fair and impartial resolution of trade disputes through our dedicated arbitration and mediation committees.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4" className="border-white/10">
                  <AccordionTrigger className="text-xl font-serif hover:text-primary transition-colors">4. Professional Development</AccordionTrigger>
                  <AccordionContent className="text-white/70 text-base leading-relaxed">
                    Regular seminars and workshops (e.g., with Indian Copper Development Centre). Participation in and organization of National/International Trade Fairs.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
