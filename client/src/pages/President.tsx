import PageHero from "@/components/PageHero";
import { Quote } from "lucide-react";

export default function President() {
  return (
    <div className="flex flex-col w-full">
      <PageHero 
        title="President's Message" 
        subtitle="Preserving Our Legacy, Powering Our Future"
        backgroundImage="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=2000"
        category="Leadership"
      />

      <div className="container mx-auto px-4 md:px-6 py-24">
        <div className="max-w-5xl mx-auto">
          <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border border-border">
            <div className="grid md:grid-cols-[1fr_2fr]">
              <div className="bg-muted relative">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                  alt="President"
                  className="w-full h-full object-cover min-h-[500px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <h3 className="text-3xl font-serif font-bold">Hemant Parikh</h3>
                  <p className="text-primary font-medium text-lg">President, BME Ltd.</p>
                </div>
              </div>

              <div className="p-10 md:p-16 flex flex-col justify-center relative">
                <Quote className="absolute top-10 right-10 w-24 h-24 text-muted/30 -z-10" />
                <h3 className="text-2xl font-serif font-bold mb-8 text-primary italic leading-relaxed">
                  "As we navigate unprecedented global change, our role has never been more vital."
                </h3>
                
                <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                  <p>
                    It is a profound honor to serve as the President of the Bombay Metal Exchange Ltd., an institution that has stood as a pillar for over 90 years.
                  </p>
                  <p>
                    Since our humble beginnings in 1933, BME has evolved into a national powerhouse representing over 600 members across India.
                  </p>
                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-foreground">Our current strategic focus:</p>
                    <ul className="list-disc list-inside space-y-2 mt-3">
                      <li>National Integration across all regions</li>
                      <li>Digital Transformation for real-time services</li>
                      <li>Policy Advocacy on critical issues</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
