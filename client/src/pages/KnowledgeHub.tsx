import PageHero from "@/components/PageHero";
import { BookOpen, LineChart, Link as LinkIcon, HeartHandshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function KnowledgeHub() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Knowledge Hub" 
        subtitle="A veritable storehouse of information for the non-ferrous metals fraternity."
        backgroundImage="https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=2000"
        category="Resources"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        <div className="grid md:grid-cols-2 gap-12 mb-24">
          <Card className="shadow-2xl border-none h-full bg-slate-900 text-white">
            <CardHeader className="p-10">
              <LineChart className="w-12 h-12 text-primary mb-6" />
              <CardTitle className="text-3xl font-serif">Technical Data & Insights</CardTitle>
            </CardHeader>
            <CardContent className="px-10 pb-10 space-y-4">
              <div className="p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                <h4 className="font-bold text-xl mb-1 text-primary">Benchmark Pricing</h4>
                <p className="text-white/60">Declared prices for Copper (Billets) and Zinc accepted nationwide.</p>
              </div>
              {/* More items... */}
            </CardContent>
          </Card>

          <Card className="shadow-2xl border-none h-full bg-gradient-copper text-white">
            <CardHeader className="p-10">
              <BookOpen className="w-12 h-12 text-white mb-6" />
              <CardTitle className="text-3xl font-serif">Reference Library</CardTitle>
            </CardHeader>
            <CardContent className="px-10 pb-10">
              <p className="text-white/90 leading-relaxed text-lg mb-8">
                Establishing an international-standard reference library with journals, bulletins, and a comprehensive data bank.
              </p>
              <Button className="w-full h-14 bg-white text-slate-900 hover:bg-white/90 text-lg font-bold rounded-xl">Access Portal</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
