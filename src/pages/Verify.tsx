import { useState, useRef, useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { 
  Search, 
  QrCode, 
  CheckCircle, 
  XCircle, 
  User, 
  BookOpen, 
  Calendar, 
  Award,
  Building2,
  Download,
  Loader2,
  Camera,
  X
} from "lucide-react";
import { toast } from "sonner";
import { Html5Qrcode } from "html5-qrcode";

// Mock certificate data
const mockCertificates: Record<string, {
  certificateNo: string;
  enrollmentNo: string;
  studentName: string;
  fatherName: string;
  courseName: string;
  duration: string;
  centerName: string;
  centerCode: string;
  issueDate: string;
  validUntil: string;
  grade: string;
  percentage: string;
  photo: string;
  status: "valid" | "expired" | "revoked";
}> = {
  "TNCS2024001234": {
    certificateNo: "TNCS2024001234",
    enrollmentNo: "ENR2023005678",
    studentName: "Rahul Kumar",
    fatherName: "Suresh Kumar",
    courseName: "DCA - Diploma in Computer Applications",
    duration: "12 Months",
    centerName: "TNCS Chennai Central",
    centerCode: "TN-CHN-001",
    issueDate: "2024-06-15",
    validUntil: "2029-06-15",
    grade: "A+",
    percentage: "92%",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    status: "valid",
  },
  "TNCS2023005678": {
    certificateNo: "TNCS2023005678",
    enrollmentNo: "ENR2022001234",
    studentName: "Priya Sharma",
    fatherName: "Rajesh Sharma",
    courseName: "ADCA - Advanced Diploma in Computer Applications",
    duration: "18 Months",
    centerName: "TNCS Bangalore",
    centerCode: "KA-BLR-001",
    issueDate: "2023-12-20",
    validUntil: "2028-12-20",
    grade: "A",
    percentage: "88%",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    status: "valid",
  },
  "TNCS2022009999": {
    certificateNo: "TNCS2022009999",
    enrollmentNo: "ENR2021007890",
    studentName: "Amit Patel",
    fatherName: "Vijay Patel",
    courseName: "Web Development Full Stack",
    duration: "12 Months",
    centerName: "TNCS Mumbai",
    centerCode: "MH-MUM-001",
    issueDate: "2022-03-10",
    validUntil: "2027-03-10",
    grade: "B+",
    percentage: "78%",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    status: "expired",
  },
};

type CertificateData = typeof mockCertificates[string];

const Verify = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState<CertificateData | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const scannerContainerRef = useRef<HTMLDivElement>(null);

  const handleSearch = async (query?: string) => {
    const searchTerm = (query || searchQuery).trim().toUpperCase();
    
    if (!searchTerm) {
      toast.error("Please enter a certificate or enrollment number");
      return;
    }

    setIsSearching(true);
    setSearchResult(null);
    setNotFound(false);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Search by certificate number or enrollment number
    const found = Object.values(mockCertificates).find(
      (cert) => 
        cert.certificateNo.toUpperCase() === searchTerm ||
        cert.enrollmentNo.toUpperCase() === searchTerm
    );

    if (found) {
      setSearchResult(found);
      toast.success("Certificate found!");
    } else {
      setNotFound(true);
      toast.error("Certificate not found");
    }

    setIsSearching(false);
  };

  const startScanner = async () => {
    if (!scannerContainerRef.current) return;

    setShowScanner(true);
    setIsScanning(true);

    try {
      scannerRef.current = new Html5Qrcode("qr-reader");
      
      await scannerRef.current.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
        },
        (decodedText) => {
          // QR code scanned successfully
          stopScanner();
          setSearchQuery(decodedText);
          handleSearch(decodedText);
        },
        () => {
          // QR code scanning in progress
        }
      );
    } catch (err) {
      console.error("Scanner error:", err);
      toast.error("Failed to start camera. Please check permissions.");
      setShowScanner(false);
      setIsScanning(false);
    }
  };

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current = null;
      } catch (err) {
        console.error("Error stopping scanner:", err);
      }
    }
    setShowScanner(false);
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current.stop().catch(() => {});
      }
    };
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "valid":
        return "text-success bg-success/10 border-success/30";
      case "expired":
        return "text-warning bg-warning/10 border-warning/30";
      case "revoked":
        return "text-destructive bg-destructive/10 border-destructive/30";
      default:
        return "text-muted-foreground bg-muted";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "valid":
        return <CheckCircle className="w-5 h-5" />;
      case "expired":
      case "revoked":
        return <XCircle className="w-5 h-5" />;
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Verify Certificate - TNCS Computer Education</title>
        <meta name="description" content="Verify TNCS Computer Education certificates online. Search by certificate number or scan QR code to authenticate student credentials." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main>
          {/* Hero Banner */}
          <section className="pt-40 pb-16 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-success/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center">
                <span className="section-badge mb-4 inline-flex">
                  <Award className="w-4 h-4" />
                  Certificate Verification
                </span>
                <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
                  Verify <span className="text-gradient">Credentials</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Enter certificate number or scan QR code to verify authenticity of TNCS certificates
                </p>
              </div>
            </div>
          </section>

          {/* Search Section */}
          <section className="py-8">
            <div className="container mx-auto px-4">
              <div className="max-w-2xl mx-auto">
                <div className="glass-card p-6 md:p-8">
                  {/* Search Input */}
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value.toUpperCase())}
                        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                        placeholder="Enter Certificate No. or Enrollment No."
                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors font-mono"
                      />
                    </div>
                    <button
                      onClick={() => handleSearch()}
                      disabled={isSearching}
                      className="btn-neon flex items-center justify-center gap-2 px-8"
                    >
                      {isSearching ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Verifying...
                        </>
                      ) : (
                        <>
                          <Search className="w-5 h-5" />
                          Verify
                        </>
                      )}
                    </button>
                  </div>

                  {/* QR Scanner Button */}
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm mb-4">OR</p>
                    <button
                      onClick={showScanner ? stopScanner : startScanner}
                      className="btn-neon-outline flex items-center justify-center gap-2 mx-auto"
                    >
                      {showScanner ? (
                        <>
                          <X className="w-5 h-5" />
                          Close Scanner
                        </>
                      ) : (
                        <>
                          <QrCode className="w-5 h-5" />
                          Scan QR Code
                        </>
                      )}
                    </button>
                  </div>

                  {/* QR Scanner */}
                  {showScanner && (
                    <div className="mt-6">
                      <div className="glass-card p-4 max-w-sm mx-auto">
                        <div 
                          id="qr-reader" 
                          ref={scannerContainerRef}
                          className="overflow-hidden rounded-lg"
                        />
                        {isScanning && (
                          <p className="text-center text-sm text-muted-foreground mt-4">
                            <Camera className="w-4 h-4 inline mr-2" />
                            Point your camera at the QR code on the certificate
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Sample Numbers */}
                  <div className="mt-6 pt-6 border-t border-border/50">
                    <p className="text-sm text-muted-foreground text-center mb-3">
                      Try these sample certificate numbers:
                    </p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {["TNCS2024001234", "TNCS2023005678", "TNCS2022009999"].map((num) => (
                        <button
                          key={num}
                          onClick={() => {
                            setSearchQuery(num);
                            handleSearch(num);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-muted/50 text-sm font-mono text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                        >
                          {num}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Results Section */}
          <section className="py-8 pb-20">
            <div className="container mx-auto px-4">
              <div className="max-w-3xl mx-auto">
                {/* Not Found State */}
                {notFound && (
                  <div className="glass-card p-8 text-center">
                    <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
                      <XCircle className="w-10 h-10 text-destructive" />
                    </div>
                    <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                      Certificate Not Found
                    </h3>
                    <p className="text-muted-foreground mb-6">
                      The certificate number you entered does not exist in our records. 
                      Please check the number and try again.
                    </p>
                    <div className="glass-card p-4 inline-block">
                      <p className="text-sm text-muted-foreground">
                        If you believe this is an error, please contact us at{" "}
                        <a href="mailto:verify@tncsindia.com" className="text-primary hover:underline">
                          verify@tncsindia.com
                        </a>
                      </p>
                    </div>
                  </div>
                )}

                {/* Certificate Found */}
                {searchResult && (
                  <div className="glass-card overflow-hidden animate-fade-in">
                    {/* Status Banner */}
                    <div className={`px-6 py-4 flex items-center justify-center gap-3 border-b ${getStatusColor(searchResult.status)}`}>
                      {getStatusIcon(searchResult.status)}
                      <span className="font-semibold capitalize">
                        {searchResult.status === "valid" 
                          ? "Verified & Valid Certificate" 
                          : searchResult.status === "expired"
                          ? "Certificate Expired"
                          : "Certificate Revoked"}
                      </span>
                    </div>

                    <div className="p-6 md:p-8">
                      {/* Header with Photo */}
                      <div className="flex flex-col sm:flex-row gap-6 items-center sm:items-start mb-8">
                        <div className="w-32 h-32 rounded-xl overflow-hidden border-2 border-primary/30 flex-shrink-0">
                          <img
                            src={searchResult.photo}
                            alt={searchResult.studentName}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="text-center sm:text-left flex-1">
                          <h3 className="font-heading text-2xl font-bold text-foreground mb-2">
                            {searchResult.studentName}
                          </h3>
                          <p className="text-muted-foreground mb-1">
                            S/O {searchResult.fatherName}
                          </p>
                          <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-3">
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/30">
                              {searchResult.certificateNo}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/30">
                              {searchResult.enrollmentNo}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Certificate Details Grid */}
                      <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <DetailCard
                          icon={BookOpen}
                          label="Course Name"
                          value={searchResult.courseName}
                        />
                        <DetailCard
                          icon={Calendar}
                          label="Duration"
                          value={searchResult.duration}
                        />
                        <DetailCard
                          icon={Building2}
                          label="Center"
                          value={`${searchResult.centerName} (${searchResult.centerCode})`}
                        />
                        <DetailCard
                          icon={Award}
                          label="Grade / Percentage"
                          value={`${searchResult.grade} (${searchResult.percentage})`}
                        />
                        <DetailCard
                          icon={Calendar}
                          label="Issue Date"
                          value={new Date(searchResult.issueDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        />
                        <DetailCard
                          icon={Calendar}
                          label="Valid Until"
                          value={new Date(searchResult.validUntil).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })}
                        />
                      </div>

                      {/* Download Button */}
                      <div className="flex justify-center">
                        <button className="btn-neon flex items-center gap-2">
                          <Download className="w-5 h-5" />
                          Download Certificate
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

const DetailCard = ({ 
  icon: Icon, 
  label, 
  value 
}: { 
  icon: typeof User; 
  label: string; 
  value: string;
}) => (
  <div className="glass-card p-4 flex items-start gap-3">
    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
      <Icon className="w-5 h-5 text-primary" />
    </div>
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-medium text-foreground">{value}</p>
    </div>
  </div>
);

export default Verify;
