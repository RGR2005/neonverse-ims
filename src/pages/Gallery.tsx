import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { Image, X } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&q=80",
    title: "Computer Lab Training",
    category: "Training",
  },
  {
    id: 2,
    src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&q=80",
    title: "Certificate Distribution",
    category: "Events",
  },
  {
    id: 3,
    src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80",
    title: "Group Discussion",
    category: "Training",
  },
  {
    id: 4,
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    title: "Annual Day Celebration",
    category: "Events",
  },
  {
    id: 5,
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80",
    title: "Students Working Together",
    category: "Training",
  },
  {
    id: 6,
    src: "https://images.unsplash.com/photo-1560439514-4e9645039924?w=600&q=80",
    title: "Seminar Session",
    category: "Events",
  },
  {
    id: 7,
    src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600&q=80",
    title: "Modern Computer Lab",
    category: "Infrastructure",
  },
  {
    id: 8,
    src: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=80",
    title: "Student Success Story",
    category: "Achievements",
  },
  {
    id: 9,
    src: "https://images.unsplash.com/photo-1524749292158-7540c2494485?w=600&q=80",
    title: "Placement Drive",
    category: "Placements",
  },
  {
    id: 10,
    src: "https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=600&q=80",
    title: "Workshop Session",
    category: "Training",
  },
  {
    id: 11,
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    title: "Reception Area",
    category: "Infrastructure",
  },
  {
    id: 12,
    src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&q=80",
    title: "Team Collaboration",
    category: "Training",
  },
];

const categories = ["All", "Training", "Events", "Infrastructure", "Achievements", "Placements"];

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState<typeof galleryImages[0] | null>(null);

  const filteredImages = selectedCategory === "All" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  return (
    <>
      <Helmet>
        <title>Gallery - TNCS Computer Education | Photos & Events</title>
        <meta name="description" content="View photos from TNCS Computer Education centers, events, training sessions, and student achievements across India." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Hero Banner */}
          <section className="pt-40 pb-20 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-warning/10 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center">
                <span className="section-badge mb-4 inline-flex">
                  <Image className="w-4 h-4" />
                  Gallery
                </span>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Our <span className="text-gradient">Moments</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Capturing memories from our centers, events, and student achievements
                </p>
              </div>
            </div>
          </section>

          {/* Category Filter */}
          <section className="py-8 bg-card/50 border-y border-border/30">
            <div className="container mx-auto px-4">
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      selectedCategory === cat
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted/50 text-muted-foreground hover:text-foreground hover:bg-muted"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Gallery Grid */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredImages.map((image) => (
                  <div
                    key={image.id}
                    onClick={() => setLightboxImage(image)}
                    className="glass-card overflow-hidden cursor-pointer group aspect-square"
                  >
                    <div className="relative w-full h-full">
                      <img
                        src={image.src}
                        alt={image.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <h3 className="font-semibold text-foreground">{image.title}</h3>
                        <p className="text-sm text-primary">{image.category}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
        
        <Footer />

        {/* Lightbox */}
        {lightboxImage && (
          <div 
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setLightboxImage(null)}
          >
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-muted hover:bg-muted/80 text-foreground transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
            <div className="max-w-4xl max-h-[80vh] relative">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.title}
                className="max-w-full max-h-[80vh] object-contain rounded-xl"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background to-transparent">
                <h3 className="font-heading text-xl font-semibold text-foreground">{lightboxImage.title}</h3>
                <p className="text-primary">{lightboxImage.category}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Gallery;
