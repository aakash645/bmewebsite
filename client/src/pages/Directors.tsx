import PageHero from "@/components/PageHero";
import { Card, CardContent } from "@/components/ui/card";

export default function Directors() {
  const officeBarers = [
    { name: "Shri Sushil R. Kothari", role: "President" },
    { name: "Shri Rikab V. Mehta", role: "Chairman Emeritus" },
    { name: "Shri Mahendra K. Mehta", role: "Sr. Vice President" },
    { name: "Shri Manish P. Jain", role: "Vice President" },
    { name: "Shri Atul L. Goyal", role: "Hon. Secretary / Director" },
    { name: "Shri Alpesh P. Munot", role: "Treasurer / Director" },
    { name: "Shri Mihir R. Parikh", role: "Hon. Jt. Secretary / Director" },
    { name: "Shri Sandeep T. Jain", role: "Imm. Past President / Director" },
  ];

  const directors = [
    { name: "Shri Hemant K. Parekh", role: "Past President / Director" },
    { name: "Shri Abhineet V. Aggarwal", role: "Director" },
    { name: "Shri Amit R. Sangai", role: "Director" },
    { name: "Shri Gautam P. Parolia", role: "Director" },
    { name: "Shri Gautam N. Jain", role: "Director" },
    { name: "Shri Chirag D. Majithia", role: "Director" },
    { name: "Shri Akash S. Shah", role: "Director" },
  ];

  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="Board of Directors" 
        subtitle="Visionary leaders guiding BME towards a sustainable future."
        backgroundImage="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=2000"
        category="Governance"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        <div className="bg-gradient-dark text-white rounded-3xl p-10 md:p-16 mb-24 shadow-2xl relative overflow-hidden">
          <div className="relative z-10 max-w-3xl">
            <h3 className="text-3xl font-serif font-bold mb-6 text-primary">Commitment to Excellence</h3>
            <p className="text-lg leading-relaxed text-white/80 mb-8">
              Our board members uphold the ideals of BME's forebearers, ensuring we remain at the forefront of innovation while honoring over 90 years of tradition and excellence in the non-ferrous metals industry.
            </p>
          </div>
        </div>

        {/* Office Bearers */}
        <div className="mb-24">
          <h2 className="text-4xl font-serif font-bold mb-12 text-center">Office Bearers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {officeBarers.map((member, i) => (
              <Card key={i} className="group hover:shadow-xl transition-all border-2 border-primary/10 hover:border-primary bg-white">
                <CardContent className="p-6">
                  <h4 className="text-lg font-serif font-bold text-foreground mb-1">{member.name}</h4>
                  <p className="text-sm text-primary font-semibold leading-relaxed">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Board Directors */}
        <div>
          <h2 className="text-4xl font-serif font-bold mb-12 text-center">Board Directors</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {directors.map((member, i) => (
              <Card key={i} className="group hover:shadow-xl transition-all border-2 border-accent/10 hover:border-accent bg-white">
                <CardContent className="p-6">
                  <h4 className="text-lg font-serif font-bold text-foreground mb-1">{member.name}</h4>
                  <p className="text-sm text-accent font-semibold leading-relaxed">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
