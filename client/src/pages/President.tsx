import { Quote } from "lucide-react";

export default function President() {
  return (
    <div className="flex flex-col w-full pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Leadership</h1>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">President's Message</h2>
          </div>

          <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border border-border">
            <div className="grid md:grid-cols-[1fr_2fr]">
              {/* Image Column */}
              <div className="bg-muted relative">
                {/* Unsplash portrait placeholder */}
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
                  alt="President Portrait"
                  className="w-full h-full object-cover min-h-[400px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-2xl font-serif font-bold">Hemant Parikh</h3>
                  <p className="text-primary font-medium">President, BME Ltd.</p>
                </div>
              </div>

              {/* Content Column */}
              <div className="p-8 md:p-12 lg:p-16 relative">
                <Quote className="absolute top-10 right-10 w-24 h-24 text-muted/50 -z-10" />
                
                <h3 className="text-2xl font-serif font-bold mb-8 text-primary">
                  "Preserving Our Legacy, Powering Our Future"
                </h3>
                
                <div className="space-y-6 text-muted-foreground leading-relaxed">
                  <p>
                    It is a profound honor to serve as the President of the Bombay Metal Exchange Ltd., an institution that has stood as a pillar of the non-ferrous metals industry for over 90 years. Since our humble beginnings in 1933, BME has evolved from a local association into a national powerhouse, representing the collective strength and aspirations of over 600 members across India.
                  </p>
                  <p>
                    As we navigate an era of unprecedented global change, the role of our Exchange has never been more vital. We are not just a marketplace; we are the <strong>"Voice of the Industry"</strong>. Our commitment remains steadfast: to protect the interests of our members, to advocate for fair trade policies, and to provide market intelligence necessary for business growth.
                  </p>

                  <h4 className="text-xl font-serif font-bold text-foreground pt-4">Our Current Focus</h4>
                  <ul className="space-y-4">
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                      <div>
                        <strong className="text-foreground">National Integration:</strong> Strengthening our regional chapters in Gujarat, North, East, and South India.
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                      <div>
                        <strong className="text-foreground">Digital Transformation:</strong> Modernizing infrastructure with advanced IT systems and mobile applications for real-time pricing.
                      </div>
                    </li>
                    <li className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2"></div>
                      <div>
                        <strong className="text-foreground">Policy Advocacy:</strong> Representing our fraternity on critical issues such as GST and BIS standards.
                      </div>
                    </li>
                  </ul>

                  <p className="pt-4">
                    To my fellow members and the wider industry: our journey is far from over. Together, we will continue to keep the torch of the Bombay Metal Exchange burning bright, ensuring that India’s non-ferrous metals sector remains a global leader for generations to come.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
