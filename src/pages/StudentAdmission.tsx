import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Helmet } from "react-helmet-async";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { 
  User, Phone, Mail, MapPin, GraduationCap, FileText, 
  Building2, BookOpen, Check, ChevronLeft, ChevronRight,
  Upload, Calendar, CreditCard, Users, AlertCircle, Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Course data
const allCourses = [
  { id: 1, name: "DCA - Diploma in Computer Applications", duration: "12 Months", fee: 15000 },
  { id: 2, name: "ADCA - Advanced Diploma in Computer Applications", duration: "18 Months", fee: 22000 },
  { id: 3, name: "Tally Prime with GST", duration: "6 Months", fee: 8000 },
  { id: 4, name: "Web Development Full Stack", duration: "12 Months", fee: 35000 },
  { id: 5, name: "Python Programming", duration: "6 Months", fee: 12000 },
  { id: 6, name: "MS Office Professional", duration: "3 Months", fee: 5000 },
  { id: 7, name: "Data Science with Python", duration: "9 Months", fee: 40000 },
  { id: 8, name: "Digital Marketing", duration: "6 Months", fee: 18000 },
  { id: 9, name: "Graphic Design", duration: "6 Months", fee: 15000 },
];

const qualifications = [
  "10th Pass",
  "12th Pass",
  "Graduate",
  "Post Graduate",
  "Diploma",
  "Other"
];

const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];
const categories = ["General", "OBC", "SC", "ST", "EWS", "Other"];
const genders = [
  { value: "male", label: "Male" },
  { value: "female", label: "Female" },
  { value: "other", label: "Other" }
];

const indianStates = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];

const steps = [
  { id: 1, title: "Select Center", icon: Building2 },
  { id: 2, title: "Personal Details", icon: User },
  { id: 3, title: "Contact Info", icon: Phone },
  { id: 4, title: "Address", icon: MapPin },
  { id: 5, title: "Education", icon: GraduationCap },
  { id: 6, title: "Course Selection", icon: BookOpen },
  { id: 7, title: "Documents", icon: FileText },
  { id: 8, title: "Review & Submit", icon: Check },
];

interface Franchise {
  id: string;
  institution_name: string;
  city: string;
  state: string;
  status: string;
}

const StudentAdmission = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const preselectedCourseId = searchParams.get('course');
  
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [franchises, setFranchises] = useState<Franchise[]>([]);
  const [loadingFranchises, setLoadingFranchises] = useState(true);
  const [selectedCourses, setSelectedCourses] = useState<number[]>([]);
  const [sameAddress, setSameAddress] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<Record<string, boolean>>({});

  const [formData, setFormData] = useState({
    // Center Selection
    franchise_id: "",
    
    // Personal Details
    first_name: "",
    last_name: "",
    father_name: "",
    mother_name: "",
    dob: "",
    gender: "",
    blood_group: "",
    category: "",
    nationality: "Indian",
    religion: "",
    
    // Contact
    email: "",
    mobile: "",
    alt_mobile: "",
    whatsapp: "",
    
    // Address
    address: "",
    city: "",
    taluka: "",
    district: "",
    state: "",
    pincode: "",
    
    // Permanent Address
    permanent_address: "",
    permanent_city: "",
    permanent_state: "",
    permanent_pincode: "",
    
    // Education
    highest_qualification: "",
    school_college: "",
    board_university: "",
    passing_year: "",
    percentage: "",
    
    // Identity
    aadhar_number: "",
    pan_number: "",
    
    // Documents
    photo_url: "",
    signature_url: "",
    aadhar_url: "",
    marksheet_url: "",
    
    remarks: "",
  });

  // Pre-select course from URL params
  useEffect(() => {
    if (preselectedCourseId) {
      const courseId = parseInt(preselectedCourseId);
      if (!isNaN(courseId) && allCourses.find(c => c.id === courseId)) {
        setSelectedCourses([courseId]);
      }
    }
  }, [preselectedCourseId]);

  // Fetch approved franchises
  useEffect(() => {
    const fetchFranchises = async () => {
      try {
        const { data, error } = await supabase
          .from("franchise_applications")
          .select("id, institution_name, city, state, status")
          .eq("status", "approved");
        
        if (error) throw error;
        
        // If no approved franchises, show demo centers
        if (!data || data.length === 0) {
          setFranchises([
            { id: "demo-1", institution_name: "TNCS Chennai Central", city: "Chennai", state: "Tamil Nadu", status: "approved" },
            { id: "demo-2", institution_name: "TNCS Bangalore Main", city: "Bangalore", state: "Karnataka", status: "approved" },
            { id: "demo-3", institution_name: "TNCS Mumbai Hub", city: "Mumbai", state: "Maharashtra", status: "approved" },
            { id: "demo-4", institution_name: "TNCS Delhi NCR", city: "Delhi", state: "Delhi", status: "approved" },
            { id: "demo-5", institution_name: "TNCS Hyderabad", city: "Hyderabad", state: "Telangana", status: "approved" },
          ]);
        } else {
          setFranchises(data);
        }
      } catch (error) {
        console.error("Error fetching franchises:", error);
        // Add mock data for demo on error
        setFranchises([
          { id: "demo-1", institution_name: "TNCS Chennai Central", city: "Chennai", state: "Tamil Nadu", status: "approved" },
          { id: "demo-2", institution_name: "TNCS Bangalore Main", city: "Bangalore", state: "Karnataka", status: "approved" },
          { id: "demo-3", institution_name: "TNCS Mumbai Hub", city: "Mumbai", state: "Maharashtra", status: "approved" },
          { id: "demo-4", institution_name: "TNCS Delhi NCR", city: "Delhi", state: "Delhi", status: "approved" },
          { id: "demo-5", institution_name: "TNCS Hyderabad", city: "Hyderabad", state: "Telangana", status: "approved" },
        ]);
      } finally {
        setLoadingFranchises(false);
      }
    };

    fetchFranchises();
  }, []);

  const updateFormData = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCourseToggle = (courseId: number) => {
    setSelectedCourses(prev => 
      prev.includes(courseId) 
        ? prev.filter(id => id !== courseId)
        : [...prev, courseId]
    );
  };

  const uploadFile = async (file: File, folder: string): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
    
    const { error: uploadError, data } = await supabase.storage
      .from('student-documents')
      .upload(fileName, file);

    if (uploadError) throw uploadError;

    const { data: urlData } = supabase.storage
      .from('student-documents')
      .getPublicUrl(fileName);

    return urlData.publicUrl;
  };

  const handleFileUpload = async (field: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      toast.error("File size should be less than 5MB");
      return;
    }

    setUploadProgress(prev => ({ ...prev, [field]: true }));

    try {
      const url = await uploadFile(file, field.replace('_url', ''));
      updateFormData(field, url);
      toast.success("File uploaded successfully");
    } catch (error) {
      console.error("Upload error:", error);
      toast.error("Failed to upload file");
    } finally {
      setUploadProgress(prev => ({ ...prev, [field]: false }));
    }
  };

  const validateStep = (step: number): boolean => {
    switch (step) {
      case 1:
        if (!formData.franchise_id) {
          toast.error("Please select a center");
          return false;
        }
        return true;
      case 2:
        if (!formData.first_name || !formData.last_name || !formData.father_name || !formData.dob || !formData.gender) {
          toast.error("Please fill all required personal details");
          return false;
        }
        return true;
      case 3:
        if (!formData.email || !formData.mobile) {
          toast.error("Please provide email and mobile number");
          return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          toast.error("Please enter a valid email address");
          return false;
        }
        const phoneRegex = /^[0-9]{10}$/;
        if (!phoneRegex.test(formData.mobile)) {
          toast.error("Please enter a valid 10-digit mobile number");
          return false;
        }
        return true;
      case 4:
        if (!formData.address || !formData.city || !formData.state || !formData.pincode) {
          toast.error("Please fill all required address fields");
          return false;
        }
        return true;
      case 5:
        if (!formData.highest_qualification) {
          toast.error("Please select your highest qualification");
          return false;
        }
        return true;
      case 6:
        if (selectedCourses.length === 0) {
          toast.error("Please select at least one course");
          return false;
        }
        return true;
      case 7:
        if (!formData.photo_url) {
          toast.error("Please upload your photo");
          return false;
        }
        return true;
      case 8:
        if (!termsAccepted) {
          toast.error("Please accept the terms and conditions");
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length));
    }
  };

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const calculateTotalFee = () => {
    return selectedCourses.reduce((total, courseId) => {
      const course = allCourses.find(c => c.id === courseId);
      return total + (course?.fee || 0);
    }, 0);
  };

  const handleSubmit = async () => {
    if (!validateStep(currentStep)) return;

    setIsSubmitting(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();

      // Insert student record
      const studentData = {
        user_id: user?.id || null,
        franchise_id: formData.franchise_id.startsWith('demo-') ? null : formData.franchise_id,
        first_name: formData.first_name,
        last_name: formData.last_name,
        father_name: formData.father_name,
        mother_name: formData.mother_name || null,
        dob: formData.dob,
        gender: formData.gender,
        blood_group: formData.blood_group || null,
        category: formData.category || null,
        nationality: formData.nationality,
        religion: formData.religion || null,
        email: formData.email,
        mobile: formData.mobile,
        alt_mobile: formData.alt_mobile || null,
        whatsapp: formData.whatsapp || null,
        address: formData.address,
        city: formData.city,
        taluka: formData.taluka || null,
        district: formData.district || null,
        state: formData.state,
        pincode: formData.pincode,
        permanent_address: sameAddress ? formData.address : formData.permanent_address,
        permanent_city: sameAddress ? formData.city : formData.permanent_city,
        permanent_state: sameAddress ? formData.state : formData.permanent_state,
        permanent_pincode: sameAddress ? formData.pincode : formData.permanent_pincode,
        highest_qualification: formData.highest_qualification,
        school_college: formData.school_college || null,
        board_university: formData.board_university || null,
        passing_year: formData.passing_year ? parseInt(formData.passing_year) : null,
        percentage: formData.percentage ? parseFloat(formData.percentage) : null,
        aadhar_number: formData.aadhar_number || null,
        pan_number: formData.pan_number || null,
        photo_url: formData.photo_url || null,
        signature_url: formData.signature_url || null,
        aadhar_url: formData.aadhar_url || null,
        marksheet_url: formData.marksheet_url || null,
        remarks: formData.remarks || null,
        status: 'pending',
      };

      const { data: student, error: studentError } = await supabase
        .from('students')
        .insert(studentData)
        .select()
        .single();

      if (studentError) throw studentError;

      // Insert course enrollments
      const enrollments = selectedCourses.map(courseId => {
        const course = allCourses.find(c => c.id === courseId);
        return {
          student_id: student.id,
          franchise_id: formData.franchise_id.startsWith('demo-') ? null : formData.franchise_id,
          course_name: course?.name || '',
          course_duration: course?.duration || '',
          course_fee: course?.fee || 0,
        };
      });

      const { error: enrollmentError } = await supabase
        .from('student_enrollments')
        .insert(enrollments);

      if (enrollmentError) throw enrollmentError;

      toast.success("Application submitted successfully! We will contact you soon.");
      navigate("/");
    } catch (error: any) {
      console.error("Submission error:", error);
      toast.error(error.message || "Failed to submit application");
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedFranchise = franchises.find(f => f.id === formData.franchise_id);

  return (
    <>
      <Helmet>
        <title>Student Admission - TNCS Computer Education</title>
        <meta name="description" content="Apply for admission at TNCS Computer Education. Enroll in professional computer courses with industry-recognized certifications." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />

        <main className="pt-32 pb-20">
          {/* Hero Section */}
          <section className="relative overflow-hidden mb-12">
            <div className="absolute inset-0 grid-bg opacity-20" />
            <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

            <div className="container mx-auto px-4 relative z-10">
              <div className="text-center mb-8">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
                  <Sparkles className="w-4 h-4" />
                  Student Admission Portal
                </span>
                <h1 className="font-heading text-4xl md:text-5xl font-bold text-foreground mb-4">
                  Start Your <span className="text-gradient">Tech Journey</span>
                </h1>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Join TNCS Computer Education and transform your career with industry-ready skills
                </p>
              </div>
            </div>
          </section>

          {/* Progress Steps */}
          <div className="container mx-auto px-4 mb-8">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between overflow-x-auto pb-2">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = currentStep === step.id;
                  const isCompleted = currentStep > step.id;

                  return (
                    <div key={step.id} className="flex items-center min-w-max">
                      <div className="flex flex-col items-center">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                            isCompleted
                              ? "bg-success text-success-foreground"
                              : isActive
                              ? "bg-primary text-primary-foreground shadow-lg shadow-primary/30"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                        </div>
                        <span className={`text-xs mt-2 font-medium ${isActive ? "text-primary" : "text-muted-foreground"}`}>
                          {step.title}
                        </span>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-12 h-0.5 mx-2 ${isCompleted ? "bg-success" : "bg-border"}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="glass-card p-8">
                
                {/* Step 1: Center Selection */}
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <Building2 className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Select Your Center</h2>
                      <p className="text-muted-foreground">Choose the TNCS center where you want to study</p>
                    </div>

                    {loadingFranchises ? (
                      <div className="text-center py-8">
                        <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto" />
                        <p className="text-muted-foreground mt-4">Loading centers...</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {franchises.map((franchise) => (
                          <div
                            key={franchise.id}
                            onClick={() => updateFormData("franchise_id", franchise.id)}
                            className={`p-6 rounded-xl border-2 cursor-pointer transition-all ${
                              formData.franchise_id === franchise.id
                                ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                                : "border-border hover:border-primary/50 bg-card/50"
                            }`}
                          >
                            <div className="flex items-start gap-4">
                              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                                formData.franchise_id === franchise.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                              }`}>
                                <Building2 className="w-6 h-6" />
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-foreground mb-1">{franchise.institution_name}</h3>
                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                  <MapPin className="w-3 h-3" />
                                  {franchise.city}, {franchise.state}
                                </p>
                              </div>
                              {formData.franchise_id === franchise.id && (
                                <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                                  <Check className="w-4 h-4 text-primary-foreground" />
                                </div>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* Step 2: Personal Details */}
                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <User className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Personal Details</h2>
                      <p className="text-muted-foreground">Tell us about yourself</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="first_name">First Name *</Label>
                        <Input
                          id="first_name"
                          value={formData.first_name}
                          onChange={(e) => updateFormData("first_name", e.target.value)}
                          placeholder="Enter first name"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="last_name">Last Name *</Label>
                        <Input
                          id="last_name"
                          value={formData.last_name}
                          onChange={(e) => updateFormData("last_name", e.target.value)}
                          placeholder="Enter last name"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="father_name">Father's Name *</Label>
                        <Input
                          id="father_name"
                          value={formData.father_name}
                          onChange={(e) => updateFormData("father_name", e.target.value)}
                          placeholder="Enter father's name"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="mother_name">Mother's Name</Label>
                        <Input
                          id="mother_name"
                          value={formData.mother_name}
                          onChange={(e) => updateFormData("mother_name", e.target.value)}
                          placeholder="Enter mother's name"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth *</Label>
                        <Input
                          id="dob"
                          type="date"
                          value={formData.dob}
                          onChange={(e) => updateFormData("dob", e.target.value)}
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Gender *</Label>
                        <Select value={formData.gender} onValueChange={(v) => updateFormData("gender", v)}>
                          <SelectTrigger className="bg-muted/50">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            {genders.map((g) => (
                              <SelectItem key={g.value} value={g.value}>{g.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Blood Group</Label>
                        <Select value={formData.blood_group} onValueChange={(v) => updateFormData("blood_group", v)}>
                          <SelectTrigger className="bg-muted/50">
                            <SelectValue placeholder="Select blood group" />
                          </SelectTrigger>
                          <SelectContent>
                            {bloodGroups.map((bg) => (
                              <SelectItem key={bg} value={bg}>{bg}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Category</Label>
                        <Select value={formData.category} onValueChange={(v) => updateFormData("category", v)}>
                          <SelectTrigger className="bg-muted/50">
                            <SelectValue placeholder="Select category" />
                          </SelectTrigger>
                          <SelectContent>
                            {categories.map((cat) => (
                              <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="religion">Religion</Label>
                        <Input
                          id="religion"
                          value={formData.religion}
                          onChange={(e) => updateFormData("religion", e.target.value)}
                          placeholder="Enter religion"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="nationality">Nationality</Label>
                        <Input
                          id="nationality"
                          value={formData.nationality}
                          onChange={(e) => updateFormData("nationality", e.target.value)}
                          placeholder="Enter nationality"
                          className="bg-muted/50"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Information */}
                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <Phone className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Contact Information</h2>
                      <p className="text-muted-foreground">How can we reach you?</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateFormData("email", e.target.value)}
                          placeholder="your.email@example.com"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="mobile">Mobile Number *</Label>
                        <Input
                          id="mobile"
                          type="tel"
                          value={formData.mobile}
                          onChange={(e) => updateFormData("mobile", e.target.value)}
                          placeholder="10-digit mobile number"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="alt_mobile">Alternate Mobile</Label>
                        <Input
                          id="alt_mobile"
                          type="tel"
                          value={formData.alt_mobile}
                          onChange={(e) => updateFormData("alt_mobile", e.target.value)}
                          placeholder="Alternate number"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="whatsapp">WhatsApp Number</Label>
                        <Input
                          id="whatsapp"
                          type="tel"
                          value={formData.whatsapp}
                          onChange={(e) => updateFormData("whatsapp", e.target.value)}
                          placeholder="WhatsApp number"
                          className="bg-muted/50"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 4: Address Details */}
                {currentStep === 4 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Address Details</h2>
                      <p className="text-muted-foreground">Where do you live?</p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground mb-4">Current Address</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="address">Full Address *</Label>
                          <Textarea
                            id="address"
                            value={formData.address}
                            onChange={(e) => updateFormData("address", e.target.value)}
                            placeholder="House No, Street, Landmark"
                            className="bg-muted/50"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            value={formData.city}
                            onChange={(e) => updateFormData("city", e.target.value)}
                            placeholder="Enter city"
                            className="bg-muted/50"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="taluka">Taluka/District</Label>
                          <Input
                            id="taluka"
                            value={formData.taluka}
                            onChange={(e) => updateFormData("taluka", e.target.value)}
                            placeholder="Enter taluka"
                            className="bg-muted/50"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label>State *</Label>
                          <Select value={formData.state} onValueChange={(v) => updateFormData("state", v)}>
                            <SelectTrigger className="bg-muted/50">
                              <SelectValue placeholder="Select state" />
                            </SelectTrigger>
                            <SelectContent>
                              {indianStates.map((state) => (
                                <SelectItem key={state} value={state}>{state}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="pincode">Pincode *</Label>
                          <Input
                            id="pincode"
                            value={formData.pincode}
                            onChange={(e) => updateFormData("pincode", e.target.value)}
                            placeholder="6-digit pincode"
                            className="bg-muted/50"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-4">
                      <Checkbox
                        id="sameAddress"
                        checked={sameAddress}
                        onCheckedChange={(checked) => setSameAddress(checked as boolean)}
                      />
                      <Label htmlFor="sameAddress" className="text-sm">
                        Permanent address is same as current address
                      </Label>
                    </div>

                    {!sameAddress && (
                      <div className="pt-4">
                        <h3 className="font-semibold text-foreground mb-4">Permanent Address</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2 md:col-span-2">
                            <Label htmlFor="permanent_address">Full Address</Label>
                            <Textarea
                              id="permanent_address"
                              value={formData.permanent_address}
                              onChange={(e) => updateFormData("permanent_address", e.target.value)}
                              placeholder="House No, Street, Landmark"
                              className="bg-muted/50"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="permanent_city">City</Label>
                            <Input
                              id="permanent_city"
                              value={formData.permanent_city}
                              onChange={(e) => updateFormData("permanent_city", e.target.value)}
                              placeholder="Enter city"
                              className="bg-muted/50"
                            />
                          </div>

                          <div className="space-y-2">
                            <Label>State</Label>
                            <Select value={formData.permanent_state} onValueChange={(v) => updateFormData("permanent_state", v)}>
                              <SelectTrigger className="bg-muted/50">
                                <SelectValue placeholder="Select state" />
                              </SelectTrigger>
                              <SelectContent>
                                {indianStates.map((state) => (
                                  <SelectItem key={state} value={state}>{state}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="permanent_pincode">Pincode</Label>
                            <Input
                              id="permanent_pincode"
                              value={formData.permanent_pincode}
                              onChange={(e) => updateFormData("permanent_pincode", e.target.value)}
                              placeholder="6-digit pincode"
                              className="bg-muted/50"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 5: Education */}
                {currentStep === 5 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <GraduationCap className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Educational Qualification</h2>
                      <p className="text-muted-foreground">Your academic background</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label>Highest Qualification *</Label>
                        <Select value={formData.highest_qualification} onValueChange={(v) => updateFormData("highest_qualification", v)}>
                          <SelectTrigger className="bg-muted/50">
                            <SelectValue placeholder="Select qualification" />
                          </SelectTrigger>
                          <SelectContent>
                            {qualifications.map((qual) => (
                              <SelectItem key={qual} value={qual}>{qual}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="school_college">School/College Name</Label>
                        <Input
                          id="school_college"
                          value={formData.school_college}
                          onChange={(e) => updateFormData("school_college", e.target.value)}
                          placeholder="Enter institution name"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="board_university">Board/University</Label>
                        <Input
                          id="board_university"
                          value={formData.board_university}
                          onChange={(e) => updateFormData("board_university", e.target.value)}
                          placeholder="Enter board or university"
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="passing_year">Passing Year</Label>
                        <Input
                          id="passing_year"
                          type="number"
                          value={formData.passing_year}
                          onChange={(e) => updateFormData("passing_year", e.target.value)}
                          placeholder="YYYY"
                          min="1990"
                          max={new Date().getFullYear()}
                          className="bg-muted/50"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="percentage">Percentage/CGPA</Label>
                        <Input
                          id="percentage"
                          value={formData.percentage}
                          onChange={(e) => updateFormData("percentage", e.target.value)}
                          placeholder="Enter percentage or CGPA"
                          className="bg-muted/50"
                        />
                      </div>
                    </div>

                    <div className="pt-6 border-t border-border">
                      <h3 className="font-semibold text-foreground mb-4">Identity Documents</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="aadhar_number">Aadhar Number</Label>
                          <Input
                            id="aadhar_number"
                            value={formData.aadhar_number}
                            onChange={(e) => updateFormData("aadhar_number", e.target.value)}
                            placeholder="12-digit Aadhar number"
                            className="bg-muted/50"
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="pan_number">PAN Number</Label>
                          <Input
                            id="pan_number"
                            value={formData.pan_number}
                            onChange={(e) => updateFormData("pan_number", e.target.value)}
                            placeholder="PAN card number"
                            className="bg-muted/50"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 6: Course Selection */}
                {currentStep === 6 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <BookOpen className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Select Your Courses</h2>
                      <p className="text-muted-foreground">Choose the courses you want to enroll in</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {allCourses.map((course) => (
                        <div
                          key={course.id}
                          onClick={() => handleCourseToggle(course.id)}
                          className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                            selectedCourses.includes(course.id)
                              ? "border-primary bg-primary/10 shadow-lg shadow-primary/20"
                              : "border-border hover:border-primary/50 bg-card/50"
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground mb-1">{course.name}</h3>
                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-3 h-3" />
                                  {course.duration}
                                </span>
                                <span className="flex items-center gap-1">
                                  <CreditCard className="w-3 h-3" />
                                  ₹{course.fee.toLocaleString()}
                                </span>
                              </div>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              selectedCourses.includes(course.id)
                                ? "bg-primary border-primary"
                                : "border-muted-foreground"
                            }`}>
                              {selectedCourses.includes(course.id) && (
                                <Check className="w-4 h-4 text-primary-foreground" />
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedCourses.length > 0 && (
                      <div className="p-6 rounded-xl bg-primary/10 border border-primary/20">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-foreground">Selected Courses</h4>
                            <p className="text-sm text-muted-foreground">{selectedCourses.length} course(s) selected</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Total Fee</p>
                            <p className="text-2xl font-bold text-primary">₹{calculateTotalFee().toLocaleString()}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Step 7: Documents */}
                {currentStep === 7 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <FileText className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Upload Documents</h2>
                      <p className="text-muted-foreground">Upload required documents (Max 5MB each)</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {[
                        { field: "photo_url", label: "Passport Photo *", icon: User },
                        { field: "signature_url", label: "Signature", icon: FileText },
                        { field: "aadhar_url", label: "Aadhar Card", icon: FileText },
                        { field: "marksheet_url", label: "Latest Marksheet", icon: GraduationCap },
                      ].map(({ field, label, icon: Icon }) => (
                        <div key={field} className="space-y-2">
                          <Label>{label}</Label>
                          <div className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
                            formData[field as keyof typeof formData]
                              ? "border-success bg-success/5"
                              : "border-border hover:border-primary/50"
                          }`}>
                            {formData[field as keyof typeof formData] ? (
                              <div className="flex items-center justify-center gap-2">
                                <Check className="w-5 h-5 text-success" />
                                <span className="text-success font-medium">Uploaded</span>
                              </div>
                            ) : uploadProgress[field] ? (
                              <div className="flex items-center justify-center gap-2">
                                <div className="animate-spin w-5 h-5 border-2 border-primary border-t-transparent rounded-full" />
                                <span className="text-muted-foreground">Uploading...</span>
                              </div>
                            ) : (
                              <>
                                <Icon className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                                <label className="cursor-pointer">
                                  <span className="text-primary hover:underline">Click to upload</span>
                                  <input
                                    type="file"
                                    accept="image/*,.pdf"
                                    onChange={(e) => handleFileUpload(field, e)}
                                    className="hidden"
                                  />
                                </label>
                                <p className="text-xs text-muted-foreground mt-1">JPG, PNG or PDF</p>
                              </>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="remarks">Additional Remarks</Label>
                      <Textarea
                        id="remarks"
                        value={formData.remarks}
                        onChange={(e) => updateFormData("remarks", e.target.value)}
                        placeholder="Any additional information..."
                        className="bg-muted/50"
                      />
                    </div>
                  </div>
                )}

                {/* Step 8: Review & Submit */}
                {currentStep === 8 && (
                  <div className="space-y-6">
                    <div className="text-center mb-8">
                      <Check className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h2 className="text-2xl font-bold text-foreground mb-2">Review Your Application</h2>
                      <p className="text-muted-foreground">Please verify all details before submitting</p>
                    </div>

                    {/* Summary Cards */}
                    <div className="space-y-4">
                      {/* Center */}
                      <div className="p-4 rounded-xl bg-card border border-border">
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Building2 className="w-4 h-4 text-primary" />
                          Selected Center
                        </h3>
                        <p className="text-muted-foreground">
                          {selectedFranchise?.institution_name} - {selectedFranchise?.city}, {selectedFranchise?.state}
                        </p>
                      </div>

                      {/* Personal Details */}
                      <div className="p-4 rounded-xl bg-card border border-border">
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <User className="w-4 h-4 text-primary" />
                          Personal Details
                        </h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <p><span className="text-muted-foreground">Name:</span> {formData.first_name} {formData.last_name}</p>
                          <p><span className="text-muted-foreground">Father:</span> {formData.father_name}</p>
                          <p><span className="text-muted-foreground">DOB:</span> {formData.dob}</p>
                          <p><span className="text-muted-foreground">Gender:</span> {formData.gender}</p>
                        </div>
                      </div>

                      {/* Contact */}
                      <div className="p-4 rounded-xl bg-card border border-border">
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <Phone className="w-4 h-4 text-primary" />
                          Contact Information
                        </h3>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <p><span className="text-muted-foreground">Email:</span> {formData.email}</p>
                          <p><span className="text-muted-foreground">Mobile:</span> {formData.mobile}</p>
                        </div>
                      </div>

                      {/* Courses */}
                      <div className="p-4 rounded-xl bg-card border border-border">
                        <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                          <BookOpen className="w-4 h-4 text-primary" />
                          Selected Courses
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedCourses.map(id => {
                            const course = allCourses.find(c => c.id === id);
                            return (
                              <span key={id} className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full">
                                {course?.name}
                              </span>
                            );
                          })}
                        </div>
                        <p className="mt-2 text-lg font-bold text-primary">
                          Total Fee: ₹{calculateTotalFee().toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Terms */}
                    <div className="p-4 rounded-xl bg-warning/10 border border-warning/20">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-warning mt-0.5" />
                        <div>
                          <h4 className="font-semibold text-foreground mb-1">Important Notice</h4>
                          <p className="text-sm text-muted-foreground">
                            Please ensure all information provided is accurate. False information may lead to rejection of your application.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <Checkbox
                        id="terms"
                        checked={termsAccepted}
                        onCheckedChange={(checked) => setTermsAccepted(checked as boolean)}
                      />
                      <Label htmlFor="terms" className="text-sm">
                        I hereby declare that all the information provided is true and correct. I agree to the terms and conditions of TNCS Computer Education.
                      </Label>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex items-center justify-between pt-8 mt-8 border-t border-border">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className="gap-2"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Previous
                  </Button>

                  {currentStep < steps.length ? (
                    <Button onClick={nextStep} className="gap-2 btn-neon">
                      Next
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  ) : (
                    <Button 
                      onClick={handleSubmit} 
                      disabled={isSubmitting}
                      className="gap-2 btn-neon"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin w-4 h-4 border-2 border-current border-t-transparent rounded-full" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Application
                          <Check className="w-4 h-4" />
                        </>
                      )}
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default StudentAdmission;
