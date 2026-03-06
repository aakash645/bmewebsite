import PageHero from "@/components/PageHero";
import { FileText, Download, Calendar } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { format } from "date-fns";

const mockCirculars = [
  { id: 1, title: "GST Rate Changes for Non-Ferrous Metals", date: new Date(), description: "Detailed notification regarding the latest GST amendments." },
  { id: 2, title: "Export Incentive Scheme 2026", date: new Date(Date.now() - 86400000 * 5), description: "New guidelines for export benefits for members." },
  { id: 3, title: "BIS Standards for Copper Rods", date: new Date(Date.now() - 86400000 * 10), description: "Updated quality control order from the ministry." },
];

export default function Circulars() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Circulars & Notices" 
        subtitle="Stay updated with the latest government notifications, GST updates, and trade circulars."
        backgroundImage="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=2000"
        category="Announcements"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 gap-6 max-w-4xl mx-auto">
            {mockCirculars.map((circular) => (
              <Card key={circular.id} className="group hover:shadow-lg transition-all border-none bg-muted/30">
                <CardContent className="p-8 flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="w-8 h-8 text-primary" />
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <Calendar className="w-3 h-3" />
                      {format(circular.date, 'MMMM dd, yyyy')}
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-primary transition-colors">{circular.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{circular.description}</p>
                  </div>
                  <Button variant="outline" size="icon" className="rounded-full">
                    <Download className="w-4 h-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
