import PageHero from "@/components/PageHero";
import { Box, Layers, Settings, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Products() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Products & Services" 
        subtitle="The backbone of the electrical, construction, and manufacturing sectors in India."
        backgroundImage="https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=2000"
        category="Portfolio"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        {/* Products Tabs */}
        <div className="mb-24">
          <Tabs defaultValue="base" className="w-full">
            <TabsList className="grid w-full grid-cols-3 max-w-2xl mx-auto mb-16 h-auto p-2 bg-muted/50 rounded-2xl">
              <TabsTrigger value="base" className="py-3 text-lg rounded-xl font-serif">Base</TabsTrigger>
              <TabsTrigger value="minor" className="py-3 text-lg rounded-xl font-serif">Minor</TabsTrigger>
              <TabsTrigger value="scrap" className="py-3 text-lg rounded-xl font-serif">Scrap</TabsTrigger>
            </TabsList>
            
            <TabsContent value="base">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {['Copper', 'Aluminium', 'Zinc', 'Lead', 'Nickel', 'Tin'].map((metal) => (
                  <Card key={metal} className="border-none shadow-lg hover:shadow-xl transition-all">
                    <CardContent className="p-10 flex flex-col items-center text-center gap-4">
                      <Box className="w-12 h-12 text-primary" />
                      <h4 className="font-bold font-serif text-2xl">{metal}</h4>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
            {/* Minor and Scrap content simplified for briefness */}
          </Tabs>
        </div>
      </div>
    </div>
  );
}
