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
  X
} from "lucide-react";
import { toast } from "sonner";
import { createWorker } from "tesseract.js";

// Step configuration
const steps = [
  { id: 1, title: "Personal Details", icon: User },
  { id: 2, title: "Aadhar Verification", icon: CreditCard },
  { id: 3, title: "Contact Info", icon: Phone },
  { id: 4, title: "Location", icon: MapPin },
  { id: 5, title: "Center Details", icon: Building2 },
  { id: 6, title: "Business Info", icon: Briefcase },
  { id: 7, title: "Documents", icon: FileText },
  { id: 8, title: "Review & Submit", icon: CheckCircle },
];

interface FormData {
  // Personal Details
  fullName: string;
  fatherName: string;
  dob: string;
  gender: string;
  qualification: string;
  
  // Aadhar Verification
  aadharNumber: string;
  aadharName: string;
  aadharDob: string;
  aadharAddress: string;
  aadharImage: File | null;
  
  // Contact Info
  email: string;
  phone: string;
  altPhone: string;
  whatsapp: string;
  
  // Location
  latitude: string;
  longitude: string;
  address: string;
  city: string;
  district: string;
  state: string;
  pincode: string;
  
  // Center Details
  centerName: string;
  centerType: string;
  spaceArea: string;
  computerCount: string;
  hasInternet: string;
  hasProjector: string;
  
  // Business Info
  experience: string;
  currentOccupation: string;
  investmentCapacity: string;
  expectedStudents: string;
  
  // Documents
  photo: File | null;
  panCard: File | null;
  addressProof: File | null;
  qualificationCert: File | null;
  
  // Terms
  agreeTerms: boolean;
  agreePrivacy: boolean;
}

const initialFormData: FormData = {
  fullName: "",
  fatherName: "",
  dob: "",
  gender: "",
  qualification: "",
  aadharNumber: "",
  aadharName: "",
  aadharDob: "",
  aadharAddress: "",
  aadharImage: null,
  email: "",
  phone: "",
  altPhone: "",
  whatsapp: "",
  latitude: "",
  longitude: "",
  address: "",
  city: "",
  district: "",
  state: "",
  pincode: "",
  centerName: "",
  centerType: "",
  spaceArea: "",
  computerCount: "",
  hasInternet: "",
  hasProjector: "",
  experience: "",
  currentOccupation: "",
  investmentCapacity: "",
  expectedStudents: "",
  photo: null,
  panCard: null,
  addressProof: null,
  qualificationCert: null,
  agreeTerms: false,
  agreePrivacy: false,
};

const Franchise = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isOcrProcessing, setIsOcrProcessing] = useState(false);
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Aadhar OCR Processing
  const processAadharImage = useCallback(async (file: File) => {
    setIsOcrProcessing(true);
    updateFormData("aadharImage", file);

    try {
      const worker = await createWorker('eng');
      const imageUrl = URL.createObjectURL(file);
      const { data: { text } } = await worker.recognize(imageUrl);
      await worker.terminate();
      URL.revokeObjectURL(imageUrl);

      // Extract Aadhar number (12 digits pattern)
      const aadharMatch = text.match(/\d{4}\s?\d{4}\s?\d{4}/);
      if (aadharMatch) {
        updateFormData("aadharNumber", aadharMatch[0].replace(/\s/g, ""));
      }

      // Extract DOB (DD/MM/YYYY or DD-MM-YYYY pattern)
      const dobMatch = text.match(/\b(\d{2}[\/\-]\d{2}[\/\-]\d{4})\b/);
      if (dobMatch) {
        updateFormData("aadharDob", dobMatch[1]);
      }

      // Extract name (usually after "Name:" or before DOB)
      const nameMatch = text.match(/(?:Name[:\s]*)?([A-Z][a-z]+(?:\s+[A-Z][a-z]+)+)/);
      if (nameMatch) {
        updateFormData("aadharName", nameMatch[1].trim());
      }

      // Extract address (multi-line text after address indicators)
      const addressLines = text.split('\n').filter(line => 
        line.length > 10 && !line.match(/\d{4}\s?\d{4}\s?\d{4}/) && 
        !line.match(/DOB|Date|Birth|Year|Government|India|UID/i)
      );
      if (addressLines.length > 0) {
        updateFormData("aadharAddress", addressLines.slice(0, 3).join(", ").trim());
      }

      toast.success("Aadhar details extracted successfully!");
    } catch (error) {
      console.error("OCR Error:", error);
      toast.error("Failed to extract Aadhar details. Please enter manually.");
    } finally {
      setIsOcrProcessing(false);
    }
  }, []);

  // GPS Location Capture
  const captureGpsLocation = useCallback(async () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser");
      return;
    }

    setIsGpsLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        updateFormData("latitude", latitude.toString());
        updateFormData("longitude", longitude.toString());

        // Reverse geocoding using OpenStreetMap Nominatim
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`
          );
          const data = await response.json();

          if (data.address) {
            const addr = data.address;
            updateFormData("address", data.display_name?.split(",").slice(0, 3).join(",") || "");
            updateFormData("city", addr.city || addr.town || addr.village || addr.suburb || "");
            updateFormData("district", addr.county || addr.state_district || "");
            updateFormData("state", addr.state || "");
            updateFormData("pincode", addr.postcode || "");
          }

          toast.success("Location captured successfully!");
        } catch (error) {
          console.error("Geocoding error:", error);
          toast.info("Location coordinates captured. Please enter address manually.");
        }

        setIsGpsLoading(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        toast.error("Failed to get location. Please enable GPS and try again.");
        setIsGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  }, []);

  const handleFileUpload = (field: keyof FormData, file: File | null) => {
    if (file && file.size > 5 * 1024 * 1024) {
      toast.error("File size must be less than 5MB");
      return;
    }
    updateFormData(field, file);
  };

  const validateStep = (): boolean => {
    switch (currentStep) {
      case 1:
        if (!formData.fullName || !formData.dob || !formData.gender) {
          toast.error("Please fill all required fields");
          return false;
        }
        break;
      case 2:
        if (!formData.aadharNumber || formData.aadharNumber.length !== 12) {
          toast.error("Please enter valid 12-digit Aadhar number");
          return false;
        }
        break;
      case 3:
        if (!formData.email || !formData.phone) {
          toast.error("Please fill email and phone number");
          return false;
        }
        break;
      case 4:
        if (!formData.address || !formData.city || !formData.state) {
          toast.error("Please fill location details");
          return false;
        }
        break;
      case 5:
        if (!formData.centerName || !formData.centerType) {
          toast.error("Please fill center details");
          return false;
        }
        break;
      case 6:
        if (!formData.investmentCapacity) {
          toast.error("Please select investment capacity");
          return false;
        }
        break;
      case 8:
        if (!formData.agreeTerms || !formData.agreePrivacy) {
          toast.error("Please agree to terms and privacy policy");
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
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 2000));
    toast.success("Franchise application submitted successfully! We'll contact you soon.");
    setFormData(initialFormData);
    setCurrentStep(1);
    setIsSubmitting(false);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <PersonalDetailsStep formData={formData} updateFormData={updateFormData} />;
      case 2:
        return (
          <AadharVerificationStep
            formData={formData}
            updateFormData={updateFormData}
            processAadharImage={processAadharImage}
            isOcrProcessing={isOcrProcessing}
            fileInputRef={fileInputRef}
          />
        );
      case 3:
        return <ContactInfoStep formData={formData} updateFormData={updateFormData} />;
      case 4:
        return (
          <LocationStep
            formData={formData}
            updateFormData={updateFormData}
            captureGpsLocation={captureGpsLocation}
            isGpsLoading={isGpsLoading}
          />
        );
      case 5:
        return <CenterDetailsStep formData={formData} updateFormData={updateFormData} />;
      case 6:
        return <BusinessInfoStep formData={formData} updateFormData={updateFormData} />;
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
        <title>Franchise Registration - TNCS Computer Education | Start Your Own Center</title>
        <meta name="description" content="Apply for TNCS Computer Education franchise. Start your own computer training center with our proven business model and comprehensive support." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main>
          {/* Hero Banner */}
          <section className="pt-40 pb-12 relative overflow-hidden">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center">
                <span className="section-badge mb-4 inline-flex">
                  <Building2 className="w-4 h-4" />
                  Franchise Partner
                </span>
                <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
                  Start Your <span className="text-gradient">TNCS Center</span>
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Join India's fastest growing computer education network
                </p>
              </div>
            </div>
          </section>

          {/* Progress Steps */}
          <section className="py-8 bg-card/50 border-y border-border/30 overflow-x-auto">
            <div className="container mx-auto px-4">
              <div className="flex justify-center min-w-max">
                <div className="flex items-center gap-2">
                  {steps.map((step, index) => (
                    <div key={step.id} className="flex items-center">
                      <div
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
                          currentStep === step.id
                            ? "bg-primary text-primary-foreground"
                            : currentStep > step.id
                            ? "bg-success/20 text-success"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <step.icon className="w-4 h-4" />
                        <span className="text-sm font-medium hidden sm:inline">{step.title}</span>
                        <span className="text-sm font-medium sm:hidden">{step.id}</span>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-8 h-0.5 mx-1 ${currentStep > step.id ? "bg-success" : "bg-border"}`} />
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
              <div className="max-w-3xl mx-auto">
                <div className="glass-card p-6 md:p-8">
                  {/* Step Title */}
                  <div className="mb-8">
                    <h2 className="font-heading text-xl md:text-2xl font-bold text-foreground flex items-center gap-3">
                      {(() => {
                        const StepIcon = steps[currentStep - 1].icon;
                        return <StepIcon className="w-6 h-6 text-primary" />;
                      })()}
                      Step {currentStep}: {steps[currentStep - 1].title}
                    </h2>
                    <p className="text-muted-foreground mt-2 text-sm">
                      Complete all required fields to proceed
                    </p>
                  </div>

                  {/* Step Content */}
                  {renderStepContent()}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
                    <button
                      onClick={prevStep}
                      disabled={currentStep === 1}
                      className="btn-neon-outline flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Previous
                    </button>

                    {currentStep < 8 ? (
                      <button onClick={nextStep} className="btn-neon flex items-center gap-2">
                        Next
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

// Step Components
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

const PersonalDetailsStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: (field: keyof FormData, value: any) => void }) => (
  <div className="space-y-6">
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="Full Name"
        required
        type="text"
        value={formData.fullName}
        onChange={(e) => updateFormData("fullName", e.target.value)}
        placeholder="Enter your full name"
      />
      <InputField
        label="Father's Name"
        type="text"
        value={formData.fatherName}
        onChange={(e) => updateFormData("fatherName", e.target.value)}
        placeholder="Enter father's name"
      />
    </div>
    <div className="grid sm:grid-cols-3 gap-6">
      <InputField
        label="Date of Birth"
        required
        type="date"
        value={formData.dob}
        onChange={(e) => updateFormData("dob", e.target.value)}
      />
      <SelectField
        label="Gender"
        required
        value={formData.gender}
        onChange={(e) => updateFormData("gender", e.target.value)}
        options={[
          { value: "male", label: "Male" },
          { value: "female", label: "Female" },
          { value: "other", label: "Other" },
        ]}
      />
      <SelectField
        label="Qualification"
        value={formData.qualification}
        onChange={(e) => updateFormData("qualification", e.target.value)}
        options={[
          { value: "10th", label: "10th Pass" },
          { value: "12th", label: "12th Pass" },
          { value: "graduate", label: "Graduate" },
          { value: "postgraduate", label: "Post Graduate" },
        ]}
      />
    </div>
  </div>
);

const AadharVerificationStep = ({
  formData,
  updateFormData,
  processAadharImage,
  isOcrProcessing,
  fileInputRef,
}: {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: any) => void;
  processAadharImage: (file: File) => void;
  isOcrProcessing: boolean;
  fileInputRef: React.RefObject<HTMLInputElement>;
}) => (
  <div className="space-y-6">
    {/* Aadhar Upload */}
    <div className="glass-card p-6 border-dashed border-2 border-primary/30 text-center">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) processAadharImage(file);
        }}
      />
      
      {formData.aadharImage ? (
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-2 text-success">
            <CheckCircle className="w-5 h-5" />
            <span>Image uploaded: {formData.aadharImage.name}</span>
          </div>
          <button
            onClick={() => fileInputRef.current?.click()}
            className="btn-neon-outline text-sm"
            disabled={isOcrProcessing}
          >
            Upload Different Image
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            {isOcrProcessing ? (
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            ) : (
              <Camera className="w-8 h-8 text-primary" />
            )}
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-1">Upload Aadhar Card Image</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Upload front side of your Aadhar card for automatic data extraction
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="btn-neon"
              disabled={isOcrProcessing}
            >
              {isOcrProcessing ? "Processing..." : "Choose Image"}
            </button>
          </div>
        </div>
      )}
    </div>

    {/* Extracted/Manual Entry Fields */}
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="Aadhar Number"
        required
        type="text"
        maxLength={12}
        value={formData.aadharNumber}
        onChange={(e) => updateFormData("aadharNumber", e.target.value.replace(/\D/g, ""))}
        placeholder="Enter 12-digit Aadhar number"
      />
      <InputField
        label="Name (as per Aadhar)"
        type="text"
        value={formData.aadharName}
        onChange={(e) => updateFormData("aadharName", e.target.value)}
        placeholder="Name on Aadhar card"
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="DOB (as per Aadhar)"
        type="text"
        value={formData.aadharDob}
        onChange={(e) => updateFormData("aadharDob", e.target.value)}
        placeholder="DD/MM/YYYY"
      />
    </div>
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">Address (as per Aadhar)</label>
      <textarea
        value={formData.aadharAddress}
        onChange={(e) => updateFormData("aadharAddress", e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
        placeholder="Address on Aadhar card"
      />
    </div>
  </div>
);

const ContactInfoStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: (field: keyof FormData, value: any) => void }) => (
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
        label="Phone Number"
        required
        type="tel"
        value={formData.phone}
        onChange={(e) => updateFormData("phone", e.target.value)}
        placeholder="+91 98765 43210"
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="Alternate Phone"
        type="tel"
        value={formData.altPhone}
        onChange={(e) => updateFormData("altPhone", e.target.value)}
        placeholder="+91 98765 43211"
      />
      <InputField
        label="WhatsApp Number"
        type="tel"
        value={formData.whatsapp}
        onChange={(e) => updateFormData("whatsapp", e.target.value)}
        placeholder="+91 98765 43210"
      />
    </div>
  </div>
);

const LocationStep = ({
  formData,
  updateFormData,
  captureGpsLocation,
  isGpsLoading,
}: {
  formData: FormData;
  updateFormData: (field: keyof FormData, value: any) => void;
  captureGpsLocation: () => void;
  isGpsLoading: boolean;
}) => (
  <div className="space-y-6">
    {/* GPS Capture Button */}
    <div className="glass-card p-6 text-center">
      <button
        onClick={captureGpsLocation}
        disabled={isGpsLoading}
        className="btn-neon flex items-center gap-2 mx-auto"
      >
        {isGpsLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Getting Location...
          </>
        ) : (
          <>
            <Navigation className="w-5 h-5" />
            Capture Current Location
          </>
        )}
      </button>
      {formData.latitude && formData.longitude && (
        <p className="text-sm text-success mt-3">
          Location captured: {formData.latitude}, {formData.longitude}
        </p>
      )}
    </div>

    {/* Address Fields */}
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Full Address <span className="text-destructive">*</span>
      </label>
      <textarea
        value={formData.address}
        onChange={(e) => updateFormData("address", e.target.value)}
        rows={3}
        className="w-full px-4 py-3 rounded-xl bg-muted/50 border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors resize-none"
        placeholder="Enter complete address"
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
        label="District"
        type="text"
        value={formData.district}
        onChange={(e) => updateFormData("district", e.target.value)}
        placeholder="District name"
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="State"
        required
        type="text"
        value={formData.state}
        onChange={(e) => updateFormData("state", e.target.value)}
        placeholder="State name"
      />
      <InputField
        label="PIN Code"
        type="text"
        maxLength={6}
        value={formData.pincode}
        onChange={(e) => updateFormData("pincode", e.target.value.replace(/\D/g, ""))}
        placeholder="6-digit PIN code"
      />
    </div>
  </div>
);

const CenterDetailsStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: (field: keyof FormData, value: any) => void }) => (
  <div className="space-y-6">
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="Proposed Center Name"
        required
        type="text"
        value={formData.centerName}
        onChange={(e) => updateFormData("centerName", e.target.value)}
        placeholder="e.g., TNCS Chennai Central"
      />
      <SelectField
        label="Center Type"
        required
        value={formData.centerType}
        onChange={(e) => updateFormData("centerType", e.target.value)}
        options={[
          { value: "owned", label: "Owned Premises" },
          { value: "rented", label: "Rented Premises" },
          { value: "shared", label: "Shared Space" },
        ]}
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <InputField
        label="Space Area (sq ft)"
        type="text"
        value={formData.spaceArea}
        onChange={(e) => updateFormData("spaceArea", e.target.value)}
        placeholder="e.g., 500"
      />
      <InputField
        label="Number of Computers"
        type="text"
        value={formData.computerCount}
        onChange={(e) => updateFormData("computerCount", e.target.value)}
        placeholder="e.g., 10"
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <SelectField
        label="Internet Connection"
        value={formData.hasInternet}
        onChange={(e) => updateFormData("hasInternet", e.target.value)}
        options={[
          { value: "yes", label: "Yes, Available" },
          { value: "no", label: "No, Will Arrange" },
        ]}
      />
      <SelectField
        label="Projector Available"
        value={formData.hasProjector}
        onChange={(e) => updateFormData("hasProjector", e.target.value)}
        options={[
          { value: "yes", label: "Yes, Available" },
          { value: "no", label: "No, Will Arrange" },
        ]}
      />
    </div>
  </div>
);

const BusinessInfoStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: (field: keyof FormData, value: any) => void }) => (
  <div className="space-y-6">
    <div className="grid sm:grid-cols-2 gap-6">
      <SelectField
        label="Experience in Education"
        value={formData.experience}
        onChange={(e) => updateFormData("experience", e.target.value)}
        options={[
          { value: "none", label: "No Experience" },
          { value: "1-2", label: "1-2 Years" },
          { value: "3-5", label: "3-5 Years" },
          { value: "5+", label: "5+ Years" },
        ]}
      />
      <SelectField
        label="Current Occupation"
        value={formData.currentOccupation}
        onChange={(e) => updateFormData("currentOccupation", e.target.value)}
        options={[
          { value: "employed", label: "Employed" },
          { value: "self-employed", label: "Self Employed" },
          { value: "business", label: "Business Owner" },
          { value: "unemployed", label: "Not Currently Working" },
        ]}
      />
    </div>
    <div className="grid sm:grid-cols-2 gap-6">
      <SelectField
        label="Investment Capacity"
        required
        value={formData.investmentCapacity}
        onChange={(e) => updateFormData("investmentCapacity", e.target.value)}
        options={[
          { value: "1-3", label: "₹1-3 Lakhs" },
          { value: "3-5", label: "₹3-5 Lakhs" },
          { value: "5-10", label: "₹5-10 Lakhs" },
          { value: "10+", label: "₹10+ Lakhs" },
        ]}
      />
      <SelectField
        label="Expected Monthly Students"
        value={formData.expectedStudents}
        onChange={(e) => updateFormData("expectedStudents", e.target.value)}
        options={[
          { value: "10-30", label: "10-30 Students" },
          { value: "30-50", label: "30-50 Students" },
          { value: "50-100", label: "50-100 Students" },
          { value: "100+", label: "100+ Students" },
        ]}
      />
    </div>
  </div>
);

const DocumentsStep = ({ formData, handleFileUpload }: { formData: FormData; handleFileUpload: (field: keyof FormData, file: File | null) => void }) => {
  const documents = [
    { field: "photo" as keyof FormData, label: "Passport Photo", accept: "image/*" },
    { field: "panCard" as keyof FormData, label: "PAN Card", accept: "image/*,.pdf" },
    { field: "addressProof" as keyof FormData, label: "Address Proof", accept: "image/*,.pdf" },
    { field: "qualificationCert" as keyof FormData, label: "Qualification Certificate", accept: "image/*,.pdf" },
  ];

  return (
    <div className="space-y-6">
      <p className="text-muted-foreground text-sm">
        Upload required documents (Max 5MB each). Supported formats: JPG, PNG, PDF
      </p>
      <div className="grid sm:grid-cols-2 gap-6">
        {documents.map((doc) => (
          <div key={doc.field} className="glass-card p-4">
            <label className="block text-sm font-medium text-foreground mb-3">{doc.label}</label>
            <input
              type="file"
              accept={doc.accept}
              onChange={(e) => handleFileUpload(doc.field, e.target.files?.[0] || null)}
              className="hidden"
              id={doc.field}
            />
            {formData[doc.field] ? (
              <div className="flex items-center justify-between">
                <span className="text-sm text-success truncate flex-1">
                  {(formData[doc.field] as File).name}
                </span>
                <button
                  onClick={() => handleFileUpload(doc.field, null)}
                  className="p-1 text-muted-foreground hover:text-destructive"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <label
                htmlFor={doc.field}
                className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-border/50 rounded-lg cursor-pointer hover:border-primary/50 transition-colors"
              >
                <Upload className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Upload</span>
              </label>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const ReviewStep = ({ formData, updateFormData }: { formData: FormData; updateFormData: (field: keyof FormData, value: any) => void }) => (
  <div className="space-y-6">
    {/* Summary */}
    <div className="space-y-4">
      <div className="glass-card p-4">
        <h4 className="font-semibold text-foreground mb-3">Personal Details</h4>
        <div className="grid sm:grid-cols-2 gap-2 text-sm">
          <p><span className="text-muted-foreground">Name:</span> {formData.fullName}</p>
          <p><span className="text-muted-foreground">DOB:</span> {formData.dob}</p>
          <p><span className="text-muted-foreground">Gender:</span> {formData.gender}</p>
          <p><span className="text-muted-foreground">Aadhar:</span> {formData.aadharNumber}</p>
        </div>
      </div>
      <div className="glass-card p-4">
        <h4 className="font-semibold text-foreground mb-3">Contact & Location</h4>
        <div className="grid sm:grid-cols-2 gap-2 text-sm">
          <p><span className="text-muted-foreground">Email:</span> {formData.email}</p>
          <p><span className="text-muted-foreground">Phone:</span> {formData.phone}</p>
          <p className="sm:col-span-2"><span className="text-muted-foreground">Address:</span> {formData.address}, {formData.city}, {formData.state}</p>
        </div>
      </div>
      <div className="glass-card p-4">
        <h4 className="font-semibold text-foreground mb-3">Center Details</h4>
        <div className="grid sm:grid-cols-2 gap-2 text-sm">
          <p><span className="text-muted-foreground">Center Name:</span> {formData.centerName}</p>
          <p><span className="text-muted-foreground">Investment:</span> ₹{formData.investmentCapacity} Lakhs</p>
        </div>
      </div>
    </div>

    {/* Terms */}
    <div className="space-y-4">
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={formData.agreeTerms}
          onChange={(e) => updateFormData("agreeTerms", e.target.checked)}
          className="mt-1 w-5 h-5 rounded border-border bg-muted accent-primary"
        />
        <span className="text-sm text-muted-foreground">
          I agree to the <a href="#" className="text-primary hover:underline">Terms and Conditions</a> of TNCS Franchise Program <span className="text-destructive">*</span>
        </span>
      </label>
      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={formData.agreePrivacy}
          onChange={(e) => updateFormData("agreePrivacy", e.target.checked)}
          className="mt-1 w-5 h-5 rounded border-border bg-muted accent-primary"
        />
        <span className="text-sm text-muted-foreground">
          I have read and agree to the <a href="#" className="text-primary hover:underline">Privacy Policy</a> <span className="text-destructive">*</span>
        </span>
      </label>
    </div>
  </div>
);

export default Franchise;
