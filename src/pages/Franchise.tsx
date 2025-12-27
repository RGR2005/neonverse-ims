import { useState, useRef, useCallback } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { 
  User, 
  CreditCard, 
  Phone, 
  MapPin, 
  Building2, 
  Briefcase, 
  FileText, 
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Upload,
  Loader2,
  Navigation,
  Camera,
  X,
  Monitor,
  Wifi,
  BookOpen,
  Shield,
  Users,
  MapPinned,
  ExternalLink
} from "lucide-react";
import { toast } from "sonner";
import { createWorker } from "tesseract.js";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { Progress } from "@/components/ui/progress";

// Indian states
const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry"
];

// Facilities options
const facilitiesOptions = [
  { value: "ups", label: "UPS/Power Backup" },
  { value: "ac", label: "Air Conditioning" },
  { value: "cctv", label: "CCTV Camera" },
  { value: "biometric", label: "Biometric Attendance" },
  { value: "projector", label: "Projector" },
  { value: "printer", label: "Printer" },
  { value: "webcam", label: "Webcam" },
  { value: "headphones", label: "Headphones" },
  { value: "water", label: "Drinking Water" },
  { value: "restroom", label: "Clean Restrooms" },
  { value: "waiting", label: "Waiting Area" },
  { value: "parking", label: "Parking" },
];

// Courses options
const coursesOptions = [
  { value: "basic", label: "Basic Computer Course" },
  { value: "dca", label: "DCA (Diploma in Computer Application)" },
  { value: "adca", label: "ADCA (Advanced DCA)" },
  { value: "tally", label: "Tally/Accounting" },
  { value: "programming", label: "Programming" },
  { value: "webdev", label: "Web Development" },
  { value: "graphic", label: "Graphic Design" },
  { value: "dataentry", label: "Data Entry" },
  { value: "msoffice", label: "MS Office" },
  { value: "typing", label: "Typing" },
];

// Step configuration
const steps = [
  { id: 1, title: "Institution", icon: Building2 },
  { id: 2, title: "Contact", icon: Phone },
  { id: 3, title: "Address", icon: MapPin },
  { id: 4, title: "GPS Location", icon: MapPinned },
  { id: 5, title: "Infrastructure", icon: Monitor },
  { id: 6, title: "Courses", icon: BookOpen },
  { id: 7, title: "Documents", icon: FileText },
  { id: 8, title: "Review", icon: CheckCircle },
];

interface FormData {
  // Institution Details
  institutionName: string;
  ownerName: string;
  designation: string;
  dob: string;
  
  // Contact Info
  email: string;
  mobile: string;
  
  // Address Details
  address: string;
  city: string;
  taluka: string;
  pincode: string;
  state: string;
  country: string;
  
  // GPS Location
  latitude: string;
  longitude: string;
  locationAccuracy: number | null;
  detectedAddress: string;
  googleMapsLink: string;
  
  // Infrastructure
  computerCount: number;
  staffCount: number;
  classroomCapacity: number;
  floorArea: number;
  internetSpeed: number;
  operationalSince: number;
  internetType: string;
  networkSetup: string;
  ownershipType: string;
  facilities: string[];
  computerSpecs: {
    os: string;
    ram: string;
    processor: string;
    monitorType: string;
    storageType: string;
  }[];
  
  // Courses
  courses: string[];
  
  // Documents
  institutePhoto: File | null;
  classroomPhoto: File | null;
  idProof: File | null;
  addressProof: File | null;
  ownerPhoto: File | null;
  ownerSignature: File | null;
  
  // Terms
  agreeTerms: boolean;
}

const initialFormData: FormData = {
  institutionName: "",
  ownerName: "",
  designation: "",
  dob: "",
  email: "",
  mobile: "",
  address: "",
  city: "",
  taluka: "",
  pincode: "",
  state: "",
  country: "India",
  latitude: "",
  longitude: "",
  locationAccuracy: null,
  detectedAddress: "",
  googleMapsLink: "",
  computerCount: 5,
  staffCount: 2,
  classroomCapacity: 20,
  floorArea: 200,
  internetSpeed: 10,
  operationalSince: new Date().getFullYear(),
  internetType: "",
  networkSetup: "",
  ownershipType: "",
  facilities: [],
  computerSpecs: [{
    os: "Windows 10",
    ram: "8GB",
    processor: "Intel i3",
    monitorType: "LED",
    storageType: "SSD"
  }],
  courses: [],
  institutePhoto: null,
  classroomPhoto: null,
  idProof: null,
  addressProof: null,
  ownerPhoto: null,
  ownerSignature: null,
  agreeTerms: false,
};

const Franchise = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { user } = useAuth();

  const updateFormData = <K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // GPS Location Capture
  const captureGpsLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsGpsLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude, accuracy } = position.coords;
        updateFormData("latitude", latitude.toString());
        updateFormData("longitude", longitude.toString());
        updateFormData("locationAccuracy", Math.round(accuracy));
        updateFormData("googleMapsLink", `https://www.google.com/maps?q=${latitude},${longitude}`);

        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
          );
          const data = await response.json();

          if (data.address) {
            const addr = data.address;
            updateFormData("detectedAddress", data.display_name || "");
            updateFormData("city", addr.city || addr.town || addr.village || addr.suburb || "");
            updateFormData("taluka", addr.county || addr.state_district || "");
            updateFormData("state", addr.state || "");
            updateFormData("pincode", addr.postcode || "");
          }

          toast.success("Location captured successfully!");
        } catch (error) {
          console.error("Geocoding error:", error);
          toast.info("Coordinates captured. Please verify address details.");
        }

        setIsGpsLoading(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        toast.error("Failed to get location. Please enable GPS and try again.");
        setIsGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
    );
  }, []);

  // Extract from Google Maps link
  const extractFromMapsLink = (link: string) => {
    const patterns = [
      /@(-?\d+\.\d+),(-?\d+\.\d+)/,
      /q=(-?\d+\.\d+),(-?\d+\.\d+)/,
      /!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/
    ];
    
    for (const pattern of patterns) {
      const match = link.match(pattern);
      if (match) {
        updateFormData("latitude", match[1]);
        updateFormData("longitude", match[2]);
        updateFormData("googleMapsLink", link);
        toast.success("Coordinates extracted from link!");
        return;
      }
    }
    toast.error("Could not extract coordinates from the link");
  };

  const handleFileUpload = async (field: keyof FormData, file: File | null) => {
    if (file && file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }
    updateFormData(field, file as any);
  };

  const uploadFile = async (file: File, path: string): Promise<string | null> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    const filePath = `${path}/${fileName}`;

    const { error } = await supabase.storage
      .from('franchise-documents')
      .upload(filePath, file);

    if (error) {
      console.error('Upload error:', error);
      return null;
    }

    const { data } = supabase.storage
      .from('franchise-documents')
      .getPublicUrl(filePath);

    return data.publicUrl;
  };

  const validateStep = (): boolean => {
    switch (currentStep) {
      case 1:
        if (!formData.institutionName || !formData.ownerName) {
          toast.error("Please fill institution and owner name");
          return false;
        }
        break;
      case 2:
        if (!formData.email || !formData.mobile) {
          toast.error("Please fill email and mobile number");
          return false;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          toast.error("Please enter a valid email address");
          return false;
        }
        break;
      case 3:
        if (!formData.address || !formData.city || !formData.state || !formData.pincode) {
          toast.error("Please fill all required address fields");
          return false;
        }
        break;
      case 5:
        if (formData.computerCount < 1) {
          toast.error("Minimum 1 computer is required");
          return false;
        }
        break;
      case 6:
        if (formData.courses.length === 0) {
          toast.error("Please select at least one course");
          return false;
        }
        break;
      case 7:
        if (!formData.institutePhoto || !formData.idProof) {
          toast.error("Please upload required documents (Institute Photo & ID Proof)");
          return false;
        }
        break;
      case 8:
        if (!formData.agreeTerms) {
          toast.error("Please agree to terms and conditions");
          return false;
        }
        break;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep() && currentStep < 8) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmit = async () => {
    if (!validateStep()) return;

    setIsSubmitting(true);
    setUploadProgress(10);

    try {
      // Upload files
      const fileFields = [
        { field: 'institutePhoto', path: 'institute-photos' },
        { field: 'classroomPhoto', path: 'classroom-photos' },
        { field: 'idProof', path: 'id-proofs' },
        { field: 'addressProof', path: 'address-proofs' },
        { field: 'ownerPhoto', path: 'owner-photos' },
        { field: 'ownerSignature', path: 'signatures' },
      ];

      const uploadedUrls: Record<string, string | null> = {};
      
      for (let i = 0; i < fileFields.length; i++) {
        const { field, path } = fileFields[i];
        const file = formData[field as keyof FormData] as File | null;
        if (file) {
          uploadedUrls[field] = await uploadFile(file, path);
        }
        setUploadProgress(10 + ((i + 1) / fileFields.length) * 50);
      }

      setUploadProgress(70);

      // Submit to database
      const { error } = await supabase
        .from('franchise_applications')
        .insert({
          user_id: user?.id || null,
          institution_name: formData.institutionName,
          owner_name: formData.ownerName,
          designation: formData.designation || null,
          dob: formData.dob || null,
          email: formData.email,
          mobile: formData.mobile,
          address: formData.address,
          city: formData.city,
          taluka: formData.taluka || null,
          pincode: formData.pincode,
          state: formData.state,
          country: formData.country,
          latitude: formData.latitude ? parseFloat(formData.latitude) : null,
          longitude: formData.longitude ? parseFloat(formData.longitude) : null,
          location_accuracy: formData.locationAccuracy,
          detected_address: formData.detectedAddress || null,
          google_maps_link: formData.googleMapsLink || null,
          computer_count: formData.computerCount,
          staff_count: formData.staffCount || null,
          classroom_capacity: formData.classroomCapacity || null,
          floor_area: formData.floorArea || null,
          internet_speed: formData.internetSpeed || null,
          operational_since: formData.operationalSince || null,
          internet_type: formData.internetType || null,
          network_setup: formData.networkSetup || null,
          ownership_type: formData.ownershipType || null,
          facilities: formData.facilities,
          computer_specs: formData.computerSpecs,
          courses: formData.courses,
          institute_photo_url: uploadedUrls.institutePhoto || null,
          classroom_photo_url: uploadedUrls.classroomPhoto || null,
          id_proof_url: uploadedUrls.idProof || null,
          address_proof_url: uploadedUrls.addressProof || null,
          owner_photo_url: uploadedUrls.ownerPhoto || null,
          owner_signature_url: uploadedUrls.ownerSignature || null,
          status: 'pending'
        });

      setUploadProgress(100);

      if (error) throw error;

      toast.success("Application submitted successfully! We'll contact you within 48 hours.");
      setFormData(initialFormData);
      setCurrentStep(1);
    } catch (error) {
      console.error('Submission error:', error);
      toast.error("Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
      setUploadProgress(0);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <InstitutionStep formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <ContactStep formData={formData} updateFormData={updateFormData} />;
      case 3:
        return <AddressStep formData={formData} updateFormData={updateFormData} />;
      case 4:
        return (
          <GPSLocationStep
            formData={formData}
            updateFormData={updateFormData}
            captureGpsLocation={captureGpsLocation}
            extractFromMapsLink={extractFromMapsLink}
            isGpsLoading={isGpsLoading}
          />
        );
      case 5:
        return <InfrastructureStep formData={formData} updateFormData={updateFormData} />;
      case 6:
        return <CoursesStep formData={formData} updateFormData={updateFormData} />;
      case 7:
        return <DocumentsStep formData={formData} handleFileUpload={handleFileUpload} />;
      case 8:
        return <ReviewStep formData={formData} updateFormData={updateFormData} />;
      default:
        return null;
    }
  };

  return (
    <>
      <Helmet>
        <title>Franchise Application - TNCS Computer Education | Start Your Own Center</title>
        <meta name="description" content="Apply for TNCS Computer Education franchise. Complete our comprehensive application form to start your own computer training center." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main>
          {/* Hero Banner */}
          <section className="pt-40 pb-8 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center">
                <span className="section-badge mb-4 inline-flex">
                  <Building2 className="w-4 h-4" />
                  Franchise Partner Application
                </span>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                  Start Your <span className="text-gradient">TNCS Center</span>
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Complete this comprehensive application to join India's fastest growing computer education network
                </p>
              </div>
            </div>
          </section>

          {/* Requirements Cards */}
          <section className="py-6">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                <RequirementCard 
                  icon={Monitor} 
                  title="Infrastructure" 
                  items={["5+ Computers", "200+ sq.ft", "Broadband", "UPS Backup"]} 
                />
                <RequirementCard 
                  icon={Users} 
                  title="Staff" 
                  items={["2+ Staff", "Graduate/Diploma", "Computer Knowledge"]} 
                />
                <RequirementCard 
                  icon={FileText} 
                  title="Documents" 
                  items={["ID Proof", "Address Proof", "Center Photos"]} 
                />
                <RequirementCard 
                  icon={Shield} 
                  title="Safety" 
                  items={["Drinking Water", "Clean Restrooms", "Proper Ventilation"]} 
                />
              </div>
            </div>
          </section>

          {/* Progress Steps */}
          <section className="py-6 bg-card/50 border-y border-border/30 overflow-x-auto">
            <div className="container mx-auto px-4">
              <div className="flex justify-center min-w-max">
                <div className="flex items-center gap-1 md:gap-2">
                  {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <button
                        onClick={() => currentStep > step.id && setCurrentStep(step.id)}
                        disabled={currentStep < step.id}
                        className={`flex items-center gap-1.5 px-2 md:px-3 py-2 rounded-lg transition-all ${
                          currentStep === step.id
                            ? "bg-primary text-primary-foreground"
                            : currentStep > step.id
                            ? "bg-success/20 text-success cursor-pointer hover:bg-success/30"
                            : "bg-muted text-muted-foreground cursor-not-allowed"
                        }`}
                      >
                        <step.icon className="w-4 h-4" />
                        <span className="text-xs md:text-sm font-medium hidden sm:inline">{step.title}</span>
                      </button>
                      {index < steps.length - 1 && (
                        <div className={`w-4 md:w-8 h-0.5 mx-0.5 md:mx-1 ${currentStep > step.id ? "bg-success" : "bg-border"}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Form Content */}
          <section className="py-12">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="glass-card p-6 md:p-8">
                  {/* Step Title */}
                  <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                      <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground flex items-center gap-3">
                        {(() => {
                          const StepIcon = steps[currentStep - 1].icon;
                          return <StepIcon className="w-6 h-6 text-primary" />;
                        })()}
                        {steps[currentStep - 1].title}
                      </h2>
                      <span className="text-sm text-muted-foreground">
                        Step {currentStep} of {steps.length}
                      </span>
                    </div>
                    <Progress value={(currentStep / steps.length) * 100} className="h-2" />
                  </div>

                  {/* Step Content */}
                  {renderStepContent()}

                  {/* Upload Progress */}
                  {isSubmitting && uploadProgress > 0 && (
                    <div className="mt-6 p-4 bg-primary/10 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-foreground">Uploading documents...</span>
                        <span className="text-sm text-primary">{uploadProgress}%</span>
                      </div>
                      <Progress value={uploadProgress} className="h-2" />
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
                    <button
                      onClick={prevStep}
                      disabled={currentStep === 1 || isSubmitting}
                      className="btn-neon-outline flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Previous
                    </button>

                    {currentStep < 8 ? (
                      <button onClick={nextStep} className="btn-neon flex items-center gap-2">
                        Next Step
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        onClick={handleSubmit}
                        disabled={isSubmitting}
                        className="btn-neon flex items-center gap-2 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            <CheckCircle className="w-4 h-4" />
                            Submit Application
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
};

// Requirement Card Component
const RequirementCard = ({ icon: Icon, title, items }: { icon: any; title: string; items: string[] }) => (
  <div className="p-4 rounded-xl bg-card/50 border border-border/50">
    <Icon className="w-6 h-6 text-primary mb-2" />
    <h3 className="font-semibold text-foreground text-sm mb-2">{title}</h3>
    <ul className="text-xs text-muted-foreground space-y-1">
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-1">
          <CheckCircle className="w-3 h-3 text-success" />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

// Input Field Component
const InputField = ({
  label,
  required,
  ...props
}: {
  label: string;
  required?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div>
    <label className="block text-sm font-medium text-foreground mb-2">
      {label} {required && <span className="text-destructive">*</span>}
    </label>
    <input
      {...props}
      className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
    />
  </div>
);

// Select Field Component
const SelectField = ({
  label,
  required,
  options,
  ...props
}: {
  label: string;
  required?: boolean;
  options: { value: string; label: string }[];
} & React.SelectHTMLAttributes<HTMLSelectElement>) => (
  <div>
    <label className="block text-sm font-medium text-foreground mb-2">
      {label} {required && <span className="text-destructive">*</span>}
    </label>
    <select
      {...props}
      className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary transition-colors"
    >
      <option value="">Select...</option>
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  </div>
);

// Step 1: Institution Details
const InstitutionStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: any }) => (
  <div className="space-y-6">
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="Institution/Center Name"
        required
        type="text"
        value={formData.institutionName}
        onChange={(e) => updateFormData("institutionName", e.target.value)}
        placeholder="e.g., TNCS Computer Education Chennai"
      />
      <InputField
        label="Owner/Director Name"
        required
        type="text"
        value={formData.ownerName}
        onChange={(e) => updateFormData("ownerName", e.target.value)}
        placeholder="Full name of owner"
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <SelectField
        label="Designation"
        value={formData.designation}
        onChange={(e) => updateFormData("designation", e.target.value)}
        options={[
          { value: "director", label: "Director" },
          { value: "partner", label: "Partner" },
          { value: "center_head", label: "Center Head" },
          { value: "owner", label: "Owner" },
          { value: "principal", label: "Principal" },
        ]}
      />
      <InputField
        label="Date of Birth"
        type="date"
        value={formData.dob}
        onChange={(e) => updateFormData("dob", e.target.value)}
      />
    </div>
  </div>
);

// Step 2: Contact Information
const ContactStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: any }) => (
  <div className="space-y-6">
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="Email Address"
        required
        type="email"
        value={formData.email}
        onChange={(e) => updateFormData("email", e.target.value)}
        placeholder="your@email.com"
      />
      <InputField
        label="Mobile Number"
        required
        type="tel"
        value={formData.mobile}
        onChange={(e) => updateFormData("mobile", e.target.value)}
        placeholder="+91 98765 43210"
      />
    </div>
  </div>
);

// Step 3: Address Details
const AddressStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: any }) => (
  <div className="space-y-6">
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Full Address <span className="text-destructive">*</span>
      </label>
      <textarea
        value={formData.address}
        onChange={(e) => updateFormData("address", e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
        placeholder="Complete street address"
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="City"
        required
        type="text"
        value={formData.city}
        onChange={(e) => updateFormData("city", e.target.value)}
        placeholder="City name"
      />
      <InputField
        label="Taluka/District"
        type="text"
        value={formData.taluka}
        onChange={(e) => updateFormData("taluka", e.target.value)}
        placeholder="District name"
      />
    </div>
    <div className="grid sm:grid-cols-3 gap-6">
      <InputField
        label="PIN Code"
        required
        type="text"
        maxLength={6}
        value={formData.pincode}
        onChange={(e) => updateFormData("pincode", e.target.value.replace(/\D/g, ""))}
        placeholder="6-digit PIN"
      />
      <SelectField
        label="State"
        required
        value={formData.state}
        onChange={(e) => updateFormData("state", e.target.value)}
        options={indianStates.map(s => ({ value: s, label: s }))}
      />
      <InputField
        label="Country"
        type="text"
        value={formData.country}
        onChange={(e) => updateFormData("country", e.target.value)}
        placeholder="India"
      />
    </div>
  </div>
);

// Step 4: GPS Location
const GPSLocationStep = ({
  formData,
  updateFormData,
  captureGpsLocation,
  extractFromMapsLink,
  isGpsLoading,
}: {
  formData: FormData;
  updateFormData: any;
  captureGpsLocation: () => void;
  extractFromMapsLink: (link: string) => void;
  isGpsLoading: boolean;
}) => {
  const [mapsLinkInput, setMapsLinkInput] = useState("");

  return (
    <div className="space-y-6">
      {/* GPS Capture */}
      <div className="glass-card p-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
            <MapPinned className="w-8 h-8 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">Capture Center Location</h3>
          <p className="text-sm text-muted-foreground">
            We need your center's GPS coordinates for verification
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {/* Method 1: Auto GPS */}
          <button
            onClick={captureGpsLocation}
            disabled={isGpsLoading}
            className="p-4 rounded-xl border-2 border-dashed border-primary/30 hover:border-primary/60 transition-colors text-center"
          >
            {isGpsLoading ? (
              <Loader2 className="w-8 h-8 text-primary animate-spin mx-auto mb-2" />
            ) : (
              <Navigation className="w-8 h-8 text-primary mx-auto mb-2" />
            )}
            <p className="font-medium text-foreground text-sm">Auto Capture GPS</p>
            <p className="text-xs text-muted-foreground">Use device location</p>
          </button>

          {/* Method 2: Google Maps Link */}
          <div className="p-4 rounded-xl border-2 border-dashed border-border/50">
            <MapPin className="w-8 h-8 text-secondary mx-auto mb-2" />
            <p className="font-medium text-foreground text-sm mb-2 text-center">From Google Maps</p>
            <input
              type="text"
              value={mapsLinkInput}
              onChange={(e) => setMapsLinkInput(e.target.value)}
              placeholder="Paste Google Maps link"
              className="w-full px-3 py-2 text-xs rounded-lg bg-muted/50 border border-border/50 text-foreground mb-2"
            />
            <button
              onClick={() => extractFromMapsLink(mapsLinkInput)}
              className="w-full text-xs py-1.5 bg-secondary/20 text-secondary rounded-lg hover:bg-secondary/30 transition-colors"
            >
              Extract
            </button>
          </div>

          {/* Method 3: Manual Entry */}
          <div className="p-4 rounded-xl border-2 border-dashed border-border/50">
            <MapPinned className="w-8 h-8 text-warning mx-auto mb-2" />
            <p className="font-medium text-foreground text-sm mb-2 text-center">Manual Entry</p>
            <input
              type="text"
              value={formData.latitude}
              onChange={(e) => updateFormData("latitude", e.target.value)}
              placeholder="Latitude"
              className="w-full px-3 py-1.5 text-xs rounded-lg bg-muted/50 border border-border/50 text-foreground mb-2"
            />
            <input
              type="text"
              value={formData.longitude}
              onChange={(e) => updateFormData("longitude", e.target.value)}
              placeholder="Longitude"
              className="w-full px-3 py-1.5 text-xs rounded-lg bg-muted/50 border border-border/50 text-foreground"
            />
          </div>
        </div>
      </div>

      {/* Location Status */}
      {formData.latitude && formData.longitude && (
        <div className="p-4 rounded-xl bg-success/10 border border-success/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="font-medium text-foreground">Location Captured</span>
            </div>
            {formData.googleMapsLink && (
              <a
                href={formData.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 text-sm text-primary hover:underline"
              >
                View on Maps <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>
          <div className="grid sm:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-muted-foreground">Latitude:</span>
              <span className="ml-2 text-foreground">{formData.latitude}</span>
            </div>
            <div>
              <span className="text-muted-foreground">Longitude:</span>
              <span className="ml-2 text-foreground">{formData.longitude}</span>
            </div>
            {formData.locationAccuracy && (
              <div>
                <span className="text-muted-foreground">Accuracy:</span>
                <span className="ml-2 text-foreground">±{formData.locationAccuracy}m</span>
              </div>
            )}
          </div>
          {formData.detectedAddress && (
            <p className="text-xs text-muted-foreground mt-3 line-clamp-2">
              {formData.detectedAddress}
            </p>
          )}
        </div>
      )}
    </div>
  );
};

// Step 5: Infrastructure
const InfrastructureStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: any }) => (
  <div className="space-y-8">
    {/* Key Stats */}
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Total Computers <span className="text-destructive">*</span>
        </label>
        <input
          type="number"
          min={1}
          value={formData.computerCount}
          onChange={(e) => updateFormData("computerCount", parseInt(e.target.value) || 1)}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary"
        />
        <p className="text-xs text-muted-foreground mt-1">Min: 5 recommended</p>
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Staff Members</label>
        <input
          type="number"
          min={0}
          value={formData.staffCount}
          onChange={(e) => updateFormData("staffCount", parseInt(e.target.value) || 0)}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Classroom Capacity</label>
        <input
          type="number"
          min={1}
          value={formData.classroomCapacity}
          onChange={(e) => updateFormData("classroomCapacity", parseInt(e.target.value) || 1)}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Floor Area (sq.ft)</label>
        <input
          type="number"
          min={1}
          value={formData.floorArea}
          onChange={(e) => updateFormData("floorArea", parseInt(e.target.value) || 1)}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Internet (Mbps)</label>
        <input
          type="number"
          min={1}
          value={formData.internetSpeed}
          onChange={(e) => updateFormData("internetSpeed", parseInt(e.target.value) || 1)}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Operating Since</label>
        <input
          type="number"
          min={1990}
          max={new Date().getFullYear()}
          value={formData.operationalSince}
          onChange={(e) => updateFormData("operationalSince", parseInt(e.target.value))}
          className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground focus:outline-none focus:border-primary"
        />
      </div>
    </div>

    {/* Other Infrastructure */}
    <div className="grid sm:grid-cols-3 gap-6">
      <SelectField
        label="Internet Type"
        value={formData.internetType}
        onChange={(e) => updateFormData("internetType", e.target.value)}
        options={[
          { value: "fiber", label: "Fiber Optic" },
          { value: "broadband", label: "Broadband" },
          { value: "wifi", label: "WiFi" },
          { value: "dongle", label: "Mobile Dongle" },
        ]}
      />
      <SelectField
        label="Network Setup"
        value={formData.networkSetup}
        onChange={(e) => updateFormData("networkSetup", e.target.value)}
        options={[
          { value: "wired", label: "Wired LAN" },
          { value: "wireless", label: "Wireless" },
          { value: "hybrid", label: "Hybrid" },
        ]}
      />
      <SelectField
        label="Ownership Type"
        value={formData.ownershipType}
        onChange={(e) => updateFormData("ownershipType", e.target.value)}
        options={[
          { value: "owned", label: "Owned" },
          { value: "rented", label: "Rented" },
          { value: "leased", label: "Leased" },
        ]}
      />
    </div>

    {/* Facilities */}
    <div>
      <label className="block text-sm font-medium text-foreground mb-3">Available Facilities</label>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {facilitiesOptions.map((facility) => (
          <label key={facility.value} className="flex items-center gap-2 p-3 rounded-lg bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors">
            <input
              type="checkbox"
              checked={formData.facilities.includes(facility.value)}
              onChange={(e) => {
                if (e.target.checked) {
                  updateFormData("facilities", [...formData.facilities, facility.value]);
                } else {
                  updateFormData("facilities", formData.facilities.filter(f => f !== facility.value));
                }
              }}
              className="w-4 h-4 rounded border-border bg-muted accent-primary"
            />
            <span className="text-sm text-foreground">{facility.label}</span>
          </label>
        ))}
      </div>
    </div>
  </div>
);

// Step 6: Courses
const CoursesStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: any }) => (
  <div className="space-y-6">
    <p className="text-muted-foreground">
      Select the courses you plan to offer at your center. <span className="text-destructive">*</span>
    </p>
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {coursesOptions.map((course) => (
        <label
          key={course.value}
          className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
            formData.courses.includes(course.value)
              ? "border-primary bg-primary/10"
              : "border-border/50 bg-muted/30 hover:border-primary/50"
          }`}
        >
          <input
            type="checkbox"
            checked={formData.courses.includes(course.value)}
            onChange={(e) => {
              if (e.target.checked) {
                updateFormData("courses", [...formData.courses, course.value]);
              } else {
                updateFormData("courses", formData.courses.filter(c => c !== course.value));
              }
            }}
            className="w-5 h-5 rounded border-border bg-muted accent-primary"
          />
          <span className="text-sm font-medium text-foreground">{course.label}</span>
        </label>
      ))}
    </div>
    <p className="text-sm text-muted-foreground">
      Selected: <span className="text-primary font-medium">{formData.courses.length}</span> courses
    </p>
  </div>
);

// Step 7: Documents
const DocumentsStep = ({ formData, handleFileUpload }: { formData: FormData; handleFileUpload: any }) => {
  const documents = [
    { field: "institutePhoto", label: "Institute/Center Photo", required: true, icon: Building2 },
    { field: "classroomPhoto", label: "Classroom Photo", required: false, icon: Monitor },
    { field: "idProof", label: "ID Proof (Aadhar/PAN)", required: true, icon: CreditCard },
    { field: "addressProof", label: "Address Proof", required: false, icon: FileText },
    { field: "ownerPhoto", label: "Owner Photo", required: false, icon: User },
    { field: "ownerSignature", label: "Owner Signature", required: false, icon: FileText },
  ];

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-sm">
        Upload required documents (Max 5MB each). Supported formats: JPG, PNG, PDF
      </p>
      <div className="grid sm:grid-cols-2 gap-4">
        {documents.map((doc) => {
          const Icon = doc.icon;
          const file = formData[doc.field as keyof FormData] as File | null;
          
          return (
            <div key={doc.field} className="p-4 rounded-xl bg-muted/30 border border-border/50">
              <div className="flex items-center gap-2 mb-3">
                <Icon className="w-4 h-4 text-primary" />
                <label className="text-sm font-medium text-foreground">
                  {doc.label} {doc.required && <span className="text-destructive">*</span>}
                </label>
              </div>
              <input
                type="file"
                accept="image/*,.pdf"
                onChange={(e) => handleFileUpload(doc.field, e.target.files?.[0] || null)}
                className="hidden"
                id={doc.field}
              />
              {file ? (
                <div className="flex items-center justify-between p-3 bg-success/10 rounded-lg border border-success/30">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-sm text-success truncate">{file.name}</span>
                  </div>
                  <button
                    onClick={() => handleFileUpload(doc.field, null)}
                    className="p-1 text-muted-foreground hover:text-destructive flex-shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <label
                  htmlFor={doc.field}
                  className="flex items-center justify-center gap-2 p-4 border-2 border-dashed border-border/50 rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
                >
                  <Upload className="w-5 h-5 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Choose file</span>
                </label>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Step 8: Review
const ReviewStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: any }) => (
  <div className="space-y-6">
    {/* Summary Cards */}
    <div className="grid md:grid-cols-2 gap-4">
      <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-primary" />
          Institution Details
        </h4>
        <div className="space-y-2 text-sm">
          <p><span className="text-muted-foreground">Name:</span> <span className="text-foreground">{formData.institutionName}</span></p>
          <p><span className="text-muted-foreground">Owner:</span> <span className="text-foreground">{formData.ownerName}</span></p>
          <p><span className="text-muted-foreground">Location:</span> <span className="text-foreground">{formData.city}, {formData.state}</span></p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Phone className="w-4 h-4 text-primary" />
          Contact Info
        </h4>
        <div className="space-y-2 text-sm">
          <p><span className="text-muted-foreground">Email:</span> <span className="text-foreground">{formData.email}</span></p>
          <p><span className="text-muted-foreground">Mobile:</span> <span className="text-foreground">{formData.mobile}</span></p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Monitor className="w-4 h-4 text-primary" />
          Infrastructure
        </h4>
        <div className="space-y-2 text-sm">
          <p><span className="text-muted-foreground">Computers:</span> <span className="text-foreground">{formData.computerCount}</span></p>
          <p><span className="text-muted-foreground">Staff:</span> <span className="text-foreground">{formData.staffCount}</span></p>
          <p><span className="text-muted-foreground">Area:</span> <span className="text-foreground">{formData.floorArea} sq.ft</span></p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-primary" />
          Courses
        </h4>
        <div className="flex flex-wrap gap-2">
          {formData.courses.map(course => {
            const courseObj = coursesOptions.find(c => c.value === course);
            return (
              <span key={course} className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full">
                {courseObj?.label || course}
              </span>
            );
          })}
        </div>
      </div>
    </div>

    {/* Documents Status */}
    <div className="p-4 rounded-xl bg-muted/30 border border-border/50">
      <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
        <FileText className="w-4 h-4 text-primary" />
        Documents Uploaded
      </h4>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {[
          { field: 'institutePhoto', label: 'Institute Photo' },
          { field: 'classroomPhoto', label: 'Classroom Photo' },
          { field: 'idProof', label: 'ID Proof' },
          { field: 'addressProof', label: 'Address Proof' },
          { field: 'ownerPhoto', label: 'Owner Photo' },
          { field: 'ownerSignature', label: 'Signature' },
        ].map(doc => {
          const file = formData[doc.field as keyof FormData] as File | null;
          return (
            <div key={doc.field} className="flex items-center gap-2 text-sm">
              {file ? (
                <CheckCircle className="w-4 h-4 text-success" />
              ) : (
                <X className="w-4 h-4 text-muted-foreground" />
              )}
              <span className={file ? "text-foreground" : "text-muted-foreground"}>{doc.label}</span>
            </div>
          );
        })}
      </div>
    </div>

    {/* Terms */}
    <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={formData.agreeTerms}
          onChange={(e) => updateFormData("agreeTerms", e.target.checked)}
          className="mt-1 w-5 h-5 rounded border-border bg-muted accent-primary"
        />
        <span className="text-sm text-muted-foreground">
          I declare that all the information provided above is true and accurate to the best of my knowledge. 
          I agree to the <a href="#" className="text-primary hover:underline">Terms and Conditions</a> and 
          <a href="#" className="text-primary hover:underline ml-1">Privacy Policy</a> of TNCS Franchise Program.
          <span className="text-destructive ml-1">*</span>
        </span>
      </label>
    </div>
  </div>
);

export default Franchise;
