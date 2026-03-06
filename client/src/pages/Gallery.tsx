import PageHero from "@/components/PageHero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const galleryItems = [
  { id: 1, category: "Events", image: "https://images.unsplash.com/photo-1540575861501-7ad060e39fe1?auto=format&fit=crop&q=80&w=800" },
  { id: 2, category: "Awards", image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=800" },
  { id: 3, category: "Exhibitions", image: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80&w=800" },
  { id: 4, category: "Events", image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80&w=800" },
  { id: 5, category: "Exhibitions", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800" },
  { id: 6, category: "Awards", image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&q=80&w=800" },
];

export default function Gallery() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="BME Gallery" 
        subtitle="Visual highlights from our trade fairs, award ceremonies, and community activities."
        backgroundImage="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=2000"
        category="Visuals"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-muted/50 p-1 rounded-full">
                <TabsTrigger value="all" className="rounded-full px-8">All</TabsTrigger>
                <TabsTrigger value="Events" className="rounded-full px-8">Events</TabsTrigger>
                <TabsTrigger value="Exhibitions" className="rounded-full px-8">Exhibitions</TabsTrigger>
                <TabsTrigger value="Awards" className="rounded-full px-8">Awards</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {galleryItems.map((item) => (
                  <div key={item.id} className="aspect-square rounded-3xl overflow-hidden shadow-lg group">
                    <img src={item.image} alt={item.category} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  </div>
                ))}
              </div>
            </TabsContent>
            
            {["Events", "Exhibitions", "Awards"].map((cat) => (
              <TabsContent key={cat} value={cat} className="mt-0">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {galleryItems.filter(item => item.category === cat).map((item) => (
                    <div key={item.id} className="aspect-square rounded-3xl overflow-hidden shadow-lg group">
                      <img src={item.image} alt={item.category} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    </div>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>
    </div>
  );
}
