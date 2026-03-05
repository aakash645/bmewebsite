import { BookOpen, LineChart, Link as LinkIcon, HeartHandshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function KnowledgeHub() {
  return (
    <div className="flex flex-col w-full pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h1 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Resources</h1>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Knowledge Hub & Community Impact</h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Dedicated to both the advancement of industry expertise and the betterment of society. A veritable storehouse of information.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <Card className="shadow-lg border-t-4 border-t-primary h-full">
            <CardHeader className="pb-4">
              <LineChart className="w-10 h-10 text-primary mb-4" />
              <CardTitle className="text-2xl font-serif">Technical Data & Insights</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-muted/50 rounded-xl">
                <h4 className="font-bold mb-1">Benchmark Pricing</h4>
                <p className="text-sm text-muted-foreground">Declared prices for Copper (Billets) and Zinc, accepted nationwide.</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <h4 className="font-bold mb-1">Regulatory Updates</h4>
                <p className="text-sm text-muted-foreground">Information on Govt. Notifications, Circulars, and GST seminars.</p>
              </div>
              <div className="p-4 bg-muted/50 rounded-xl">
                <h4 className="font-bold mb-1">Technical Education</h4>
                <p className="text-sm text-muted-foreground">Workshops hosted with the Indian Copper Development Centre.</p>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-lg border-t-4 border-t-secondary h-full bg-gradient-to-b from-white to-muted/20">
            <CardHeader className="pb-4">
              <BookOpen className="w-10 h-10 text-secondary mb-4" />
              <CardTitle className="text-2xl font-serif">Reference Library</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed mb-6">
                We are establishing a modern reference library of international standards. It will feature journals, bulletins, and a comprehensive data bank on non-ferrous metals to aid our members in making informed decisions.
              </p>
              <Button variant="outline" className="w-full gap-2">
                <LinkIcon className="w-4 h-4" /> Access Digital Portal
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Community Impact */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          {/* Unsplash charity/community abstract */}
          <img 
            src="https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&q=80&w=1200" 
            alt="Community Support"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 to-slate-900/70"></div>
          
          <div className="relative z-10 p-10 md:p-20 flex flex-col md:flex-row items-center gap-12 text-white">
            <div className="md:w-1/3 flex justify-center">
              <div className="w-32 h-32 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20">
                <HeartHandshake className="w-16 h-16 text-primary" />
              </div>
            </div>
            <div className="md:w-2/3">
              <h3 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Social Responsibility</h3>
              <h4 className="text-3xl md:text-4xl font-serif font-bold mb-6">BME Charitable Trust</h4>
              <p className="text-lg text-white/80 leading-relaxed">
                Beyond commercial excellence, we are deeply rooted in giving back. The Bombay Metal Exchange Charitable Trust fulfills our social responsibilities by rendering critical medical, educational, and social services to the needy and deserving sections of our society.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
