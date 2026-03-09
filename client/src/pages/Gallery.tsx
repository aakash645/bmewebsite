import PageHero from "@/components/PageHero";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const galleryItems = [
  { id: 1, category: "Events", title: "Annual Conference", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" },
  { id: 2, category: "Awards", title: "Dhaturatna Award", image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=800" },
  { id: 3, category: "Exhibitions", title: "Trade Fair", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800" },
  { id: 4, category: "Events", title: "Industry Meet", image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800" },
  { id: 5, category: "Exhibitions", title: "Metals Showcase", image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800" },
  { id: 6, category: "Awards", title: "Excellence Recognition", image: "https://images.unsplash.com/photo-1551818255-e6e10975bc17?auto=format&fit=crop&q=80&w=800" },
  { id: 7, category: "Events", title: "Member Gathering", image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&q=80&w=800" },
  { id: 8, category: "Exhibitions", title: "Regional Chapter", image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=800" },
  { id: 9, category: "Awards", title: "Innovation Award", image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&q=80&w=800" },
];

export default function Gallery() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="BME Gallery" 
        subtitle="Visual highlights from our trade fairs, award ceremonies, and community activities."
        backgroundImage="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000"
        category="Visuals"
      />

      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs defaultValue="all" className="w-full">
            <div className="flex justify-center mb-12">
              <TabsList className="bg-muted/50 p-1 rounded-full border-2 border-primary/20">
                <TabsTrigger value="all" className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white">All</TabsTrigger>
                <TabsTrigger value="Events" className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white">Events</TabsTrigger>
                <TabsTrigger value="Exhibitions" className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white">Exhibitions</TabsTrigger>
                <TabsTrigger value="Awards" className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white">Awards</TabsTrigger>
              </TabsList>
            </div>

            <TabsContent value="all" className="mt-0">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {galleryItems.map((item) => (
                  <div key={item.id} className="aspect-square rounded-2xl overflow-hidden shadow-lg group relative">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <p className="text-white font-semibold text-sm">{item.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>
            
            {["Events", "Exhibitions", "Awards"].map((cat) => (
              <TabsContent key={cat} value={cat} className="mt-0">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                  {galleryItems.filter(item => item.category === cat).map((item) => (
                    <div key={item.id} className="aspect-square rounded-2xl overflow-hidden shadow-lg group relative">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                        <p className="text-white font-semibold text-sm">{item.title}</p>
                      </div>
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
