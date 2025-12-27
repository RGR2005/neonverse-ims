import { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { MapPin, Users, Phone, Search, Building2 } from "lucide-react";

const centersData = [
  {
    id: 1,
    name: "TNCS Chennai Central",
    city: "Chennai",
    state: "Tamil Nadu",
    address: "123 Anna Salai, Chennai - 600001",
    phone: "+91 98765 43210",
    students: 1500,
    courses: 25,
  },
  {
    id: 2,
    name: "TNCS Coimbatore",
    city: "Coimbatore",
    state: "Tamil Nadu",
    address: "45 RS Puram, Coimbatore - 641002",
    phone: "+91 98765 43211",
    students: 1200,
    courses: 20,
  },
  {
    id: 3,
    name: "TNCS Madurai",
    city: "Madurai",
    state: "Tamil Nadu",
    address: "78 Periyar Road, Madurai - 625001",
    phone: "+91 98765 43212",
    students: 900,
    courses: 18,
  },
  {
    id: 4,
    name: "TNCS Bangalore",
    city: "Bangalore",
    state: "Karnataka",
    address: "22 MG Road, Bangalore - 560001",
    phone: "+91 98765 43213",
    students: 2000,
    courses: 30,
  },
  {
    id: 5,
    name: "TNCS Hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    address: "56 Banjara Hills, Hyderabad - 500034",
    phone: "+91 98765 43214",
    students: 1800,
    courses: 28,
  },
  {
    id: 6,
    name: "TNCS Mumbai",
    city: "Mumbai",
    state: "Maharashtra",
    address: "89 Andheri West, Mumbai - 400058",
    phone: "+91 98765 43215",
    students: 2500,
    courses: 35,
  },
  {
    id: 7,
    name: "TNCS Delhi",
    city: "New Delhi",
    state: "Delhi",
    address: "34 Connaught Place, New Delhi - 110001",
    phone: "+91 98765 43216",
    students: 2200,
    courses: 32,
  },
  {
    id: 8,
    name: "TNCS Pune",
    city: "Pune",
    state: "Maharashtra",
    address: "67 FC Road, Pune - 411004",
    phone: "+91 98765 43217",
    students: 1400,
    courses: 22,
  },
  {
    id: 9,
    name: "TNCS Kolkata",
    city: "Kolkata",
    state: "West Bengal",
    address: "12 Park Street, Kolkata - 700016",
    phone: "+91 98765 43218",
    students: 1600,
    courses: 24,
  },
];

const states = ["All States", "Tamil Nadu", "Karnataka", "Telangana", "Maharashtra", "Delhi", "West Bengal"];

const Centers = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedState, setSelectedState] = useState("All States");

  const filteredCenters = centersData.filter((center) => {
    const matchesSearch = 
      center.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      center.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesState = selectedState === "All States" || center.state === selectedState;
    return matchesSearch && matchesState;
  });

  // Group centers by state
  const groupedCenters = filteredCenters.reduce((acc, center) => {
    if (!acc[center.state]) {
      acc[center.state] = [];
    }
    acc[center.state].push(center);
    return acc;
  }, {} as Record<string, typeof centersData>);

  return (
    <>
      <Helmet>
        <title>Our Centers - TNCS Computer Education | 500+ Centers Across India</title>
        <meta name="description" content="Find TNCS Computer Education centers near you. 500+ training centers across India offering quality computer courses with certified faculty." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Header />
        
        <main>
          {/* Hero Banner */}
          <section className="pt-40 pb-20 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-success/10 rounded-full blur-3xl" />
            
            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center">
                <span className="section-badge mb-4 inline-flex">
                  <Building2 className="w-4 h-4" />
                  Our Centers
                </span>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Find a Center <span className="text-gradient">Near You</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  With 500+ centers across India, quality computer education is always within reach
                </p>
              </div>
            </div>
          </section>

          {/* Filters */}
          <section className="py-8 bg-card/50 border-y border-border/30">
            <div className="container mx-auto px-4">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search */}
                <div className="relative w-full md:w-96">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <input
                    type="text"
                    placeholder="Search by city or center name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>

                {/* State Filter */}
                <select
                  value={selectedState}
                  onChange={(e) => setSelectedState(e.target.value)}
                  className="px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary transition-colors"
                >
                  {states.map((state) => (
                    <option key={state} value={state}>{state}</option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          {/* Centers List */}
          <section className="py-16">
            <div className="container mx-auto px-4">
              {Object.keys(groupedCenters).length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground text-lg">No centers found matching your criteria.</p>
                </div>
              ) : (
                Object.entries(groupedCenters).map(([state, centers]) => (
                  <div key={state} className="mb-12">
                    <h2 className="font-heading text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                      <MapPin className="w-6 h-6 text-primary" />
                      {state}
                      <span className="text-sm font-normal text-muted-foreground ml-2">
                        ({centers.length} centers)
                      </span>
                    </h2>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {centers.map((center) => (
                        <div key={center.id} className="glass-card p-6 group hover:border-primary/50">
                          <h3 className="font-heading font-semibold text-lg text-foreground mb-4 group-hover:text-primary transition-colors">
                            {center.name}
                          </h3>
                          
                          <div className="space-y-3 text-sm">
                            <div className="flex items-start gap-3">
                              <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                              <span className="text-muted-foreground">{center.address}</span>
                            </div>
                            <div className="flex items-center gap-3">
                              <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                              <a href={`tel:${center.phone}`} className="text-muted-foreground hover:text-primary transition-colors">
                                {center.phone}
                              </a>
                            </div>
                          </div>
                          
                          <div className="flex gap-4 mt-6 pt-4 border-t border-border/50">
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4 text-primary" />
                              <span className="text-sm text-muted-foreground">{center.students}+ Students</span>
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {center.courses} Courses
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Centers;
