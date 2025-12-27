import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  FileText, 
  Building2, 
  LogOut, 
  Settings,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  Home,
  BookOpen,
  TrendingUp,
  Bell,
  ChevronRight,
  Activity,
  Award,
  Zap
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { 
  Skeleton, 
  SkeletonCard, 
  SkeletonProfile, 
  SkeletonSection 
} from "@/components/ui/skeleton";

interface FormSubmission {
  id: string;
  form_type: string;
  data: Record<string, unknown>;
  status: string;
  created_at: string;
}

interface FranchiseApplication {
  id: string;
  institution_name: string;
  owner_name: string;
  city: string;
  state: string;
  status: string;
  created_at: string;
}

interface Enquiry {
  id: string;
  name: string;
  course: string | null;
  status: string;
  created_at: string;
}

const VisitorDashboard = () => {
  const { user, profile, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [franchiseApps, setFranchiseApps] = useState<FranchiseApplication[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      try {
        const { data: submissionsData } = await supabase
          .from("form_submissions")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        const { data: franchiseData } = await supabase
          .from("franchise_applications")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        const { data: enquiriesData } = await supabase
          .from("enquiries")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        setSubmissions((submissionsData as FormSubmission[]) || []);
        setFranchiseApps((franchiseData as FranchiseApplication[]) || []);
        setEnquiries((enquiriesData as Enquiry[]) || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setDataLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  const handleSignOut = async () => {
    await signOut();
    toast.success("Signed out successfully");
    navigate("/");
  };

  const getStatusBadge = (status: string) => {
    const statusConfig: Record<string, { color: string; bgColor: string; icon: React.ReactNode }> = {
      pending: { 
        color: "text-warning", 
        bgColor: "bg-warning/10 border-warning/30", 
        icon: <Clock className="w-3 h-3" /> 
      },
      approved: { 
        color: "text-success", 
        bgColor: "bg-success/10 border-success/30", 
        icon: <CheckCircle className="w-3 h-3" /> 
      },
      completed: { 
        color: "text-success", 
        bgColor: "bg-success/10 border-success/30", 
        icon: <CheckCircle className="w-3 h-3" /> 
      },
      rejected: { 
        color: "text-destructive", 
        bgColor: "bg-destructive/10 border-destructive/30", 
        icon: <AlertCircle className="w-3 h-3" /> 
      },
      new: { 
        color: "text-primary", 
        bgColor: "bg-primary/10 border-primary/30", 
        icon: <Zap className="w-3 h-3" /> 
      },
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${config.color} ${config.bgColor}`}>
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const totalActivities = submissions.length + franchiseApps.length + enquiries.length;
  const completedActivities = [...submissions, ...franchiseApps, ...enquiries].filter(
    item => item.status === 'completed' || item.status === 'approved'
  ).length;
  const progressPercentage = totalActivities > 0 ? (completedActivities / totalActivities) * 100 : 0;

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-background">
        {/* Skeleton Header */}
        <header className="border-b border-border/50 bg-card/80 backdrop-blur-xl sticky top-0 z-50">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center gap-3">
                <Skeleton className="w-10 h-10 rounded-xl" />
                <Skeleton className="h-6 w-32 hidden sm:block" />
              </div>
              <div className="flex items-center gap-3">
                <Skeleton className="w-9 h-9 rounded-full" />
                <Skeleton className="w-9 h-9 rounded-full" />
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 lg:px-8 py-8">
          {/* Skeleton Hero */}
          <SkeletonProfile className="mb-8" />

          {/* Skeleton Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>

          {/* Skeleton Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <SkeletonSection itemCount={3} />
              <SkeletonSection itemCount={2} />
            </div>
            <div className="space-y-6">
              <SkeletonSection itemCount={4} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Premium Header */}
      <header className="border-b border-border/50 bg-card/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <span className="text-primary-foreground font-bold text-lg">T</span>
                </div>
                <span className="font-heading font-bold text-xl hidden sm:block">
                  TNCS <span className="text-primary">Portal</span>
                </span>
              </Link>
            </div>
            
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full"></span>
              </Button>
              
              <Link to="/">
                <Button variant="ghost" size="icon">
                  <Home className="w-5 h-5 text-muted-foreground" />
                </Button>
              </Link>
              
              <div className="h-6 w-px bg-border/50 hidden sm:block"></div>
              
              <div className="flex items-center gap-3">
                <Avatar className="w-9 h-9 border-2 border-primary/30">
                  <AvatarImage src={profile?.avatar_url || undefined} />
                  <AvatarFallback className="bg-primary/20 text-primary text-sm font-semibold">
                    {profile?.name?.charAt(0)?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-foreground leading-none">{profile?.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Member</p>
                </div>
              </div>
              
              <Button variant="ghost" size="sm" onClick={handleSignOut} className="text-muted-foreground hover:text-destructive">
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        {/* Hero Welcome Section */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary/20 via-card to-secondary/10 border border-border/50 p-8 lg:p-10 mb-8">
          {/* Background Elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center gap-6 lg:gap-10">
            {/* Avatar Section */}
            <div className="relative">
              <div className="w-24 h-24 lg:w-28 lg:h-28 rounded-2xl bg-gradient-to-br from-primary/30 to-secondary/30 p-1">
                <div className="w-full h-full rounded-xl overflow-hidden bg-card flex items-center justify-center">
                  {profile?.avatar_url ? (
                    <img src={profile.avatar_url} alt={profile.name} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-12 h-12 text-primary" />
                  )}
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-lg bg-success flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-success-foreground" />
              </div>
            </div>
            
            {/* Info Section */}
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/20 text-primary border border-primary/30">
                  Active Member
                </span>
              </div>
              <h1 className="font-heading text-3xl lg:text-4xl font-bold text-foreground mb-3">
                Welcome back, <span className="text-gradient">{profile?.name?.split(' ')[0] || "User"}</span>
              </h1>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  {profile?.email || user?.email}
                </span>
                {profile?.phone && (
                  <span className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-primary" />
                    {profile.phone}
                  </span>
                )}
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  Since {new Date(profile?.created_at || "").toLocaleDateString('en-US', { month: 'short', year: 'numeric' })}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <Link to="/visitor/profile">
                <Button className="bg-card hover:bg-muted border border-border/50">
                  <Settings className="w-4 h-4 mr-2" />
                  Edit Profile
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Total Activities */}
          <div className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-6 hover:border-primary/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-primary/10 transition-colors"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Activity className="w-6 h-6 text-primary" />
              </div>
              <p className="text-3xl font-bold text-foreground mb-1">{totalActivities}</p>
              <p className="text-sm text-muted-foreground">Total Activities</p>
            </div>
          </div>

          {/* Enquiries */}
          <div className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-6 hover:border-success/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-success/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-success/10 transition-colors"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-success/10 flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-success" />
              </div>
              <p className="text-3xl font-bold text-foreground mb-1">{enquiries.length}</p>
              <p className="text-sm text-muted-foreground">Course Enquiries</p>
            </div>
          </div>

          {/* Franchise Apps */}
          <div className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-6 hover:border-secondary/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-secondary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-secondary/10 transition-colors"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-secondary" />
              </div>
              <p className="text-3xl font-bold text-foreground mb-1">{franchiseApps.length}</p>
              <p className="text-sm text-muted-foreground">Franchise Apps</p>
            </div>
          </div>

          {/* Completion Rate */}
          <div className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 p-6 hover:border-warning/50 transition-all duration-300">
            <div className="absolute top-0 right-0 w-20 h-20 bg-warning/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:bg-warning/10 transition-colors"></div>
            <div className="relative z-10">
              <div className="w-12 h-12 rounded-xl bg-warning/10 flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-warning" />
              </div>
              <p className="text-3xl font-bold text-foreground mb-1">{Math.round(progressPercentage)}%</p>
              <p className="text-sm text-muted-foreground">Completion Rate</p>
              <Progress value={progressPercentage} className="mt-3 h-1.5" />
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Enquiries & Applications */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Enquiries */}
            <div className="rounded-2xl bg-card border border-border/50 overflow-hidden">
              <div className="p-6 border-b border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-success" />
                  </div>
                  <div>
                    <h2 className="font-heading font-semibold text-foreground">Course Enquiries</h2>
                    <p className="text-xs text-muted-foreground">{enquiries.length} total enquiries</p>
                  </div>
                </div>
                <Link to="/enquiry" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                  New Enquiry <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="p-4">
                {enquiries.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
                      <BookOpen className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground mb-3">No enquiries yet</p>
                    <Link to="/enquiry">
                      <Button size="sm" variant="outline">Submit an Enquiry</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {enquiries.slice(0, 4).map((enquiry) => (
                      <div key={enquiry.id} className="group p-4 rounded-xl bg-muted/30 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center">
                              <Award className="w-5 h-5 text-success" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{enquiry.course || "General Enquiry"}</p>
                              <p className="text-xs text-muted-foreground">
                                {new Date(enquiry.created_at).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric',
                                  year: 'numeric'
                                })}
                              </p>
                            </div>
                          </div>
                          {getStatusBadge(enquiry.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Franchise Applications */}
            <div className="rounded-2xl bg-card border border-border/50 overflow-hidden">
              <div className="p-6 border-b border-border/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                    <Building2 className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h2 className="font-heading font-semibold text-foreground">Franchise Applications</h2>
                    <p className="text-xs text-muted-foreground">{franchiseApps.length} applications</p>
                  </div>
                </div>
                <Link to="/franchise" className="text-primary text-sm font-medium hover:underline flex items-center gap-1">
                  Apply Now <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              
              <div className="p-4">
                {franchiseApps.length === 0 ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mx-auto mb-4">
                      <Building2 className="w-8 h-8 text-muted-foreground" />
                    </div>
                    <p className="text-muted-foreground mb-3">No applications yet</p>
                    <Link to="/franchise">
                      <Button size="sm" variant="outline">Apply for Franchise</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {franchiseApps.slice(0, 4).map((app) => (
                      <div key={app.id} className="group p-4 rounded-xl bg-muted/30 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-secondary" />
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{app.institution_name || `${app.city}, ${app.state}`}</p>
                              <p className="text-xs text-muted-foreground">
                                Applied {new Date(app.created_at).toLocaleDateString('en-US', { 
                                  month: 'short', 
                                  day: 'numeric'
                                })}
                              </p>
                            </div>
                          </div>
                          {getStatusBadge(app.status)}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Actions & Recent Activity */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="rounded-2xl bg-card border border-border/50 p-6">
              <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-primary" />
                Quick Actions
              </h2>
              <div className="space-y-3">
                <Link to="/courses" className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <BookOpen className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">Browse Courses</p>
                    <p className="text-xs text-muted-foreground">Explore our programs</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
                
                <Link to="/enquiry" className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-success/10 flex items-center justify-center group-hover:bg-success/20 transition-colors">
                    <FileText className="w-5 h-5 text-success" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">Submit Enquiry</p>
                    <p className="text-xs text-muted-foreground">Get course info</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-success transition-colors" />
                </Link>
                
                <Link to="/franchise" className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center group-hover:bg-secondary/20 transition-colors">
                    <Building2 className="w-5 h-5 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">Franchise Enquiry</p>
                    <p className="text-xs text-muted-foreground">Partner with us</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-secondary transition-colors" />
                </Link>
                
                <Link to="/verify" className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/50 border border-transparent hover:border-border/50 transition-all group">
                  <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center group-hover:bg-warning/20 transition-colors">
                    <CheckCircle className="w-5 h-5 text-warning" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">Verify Certificate</p>
                    <p className="text-xs text-muted-foreground">Check authenticity</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-warning transition-colors" />
                </Link>
              </div>
            </div>

            {/* Form Submissions */}
            <div className="rounded-2xl bg-card border border-border/50 p-6">
              <h2 className="font-heading font-semibold text-foreground mb-4 flex items-center gap-2">
                <FileText className="w-5 h-5 text-warning" />
                Recent Submissions
              </h2>
              
              {submissions.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-xl bg-muted/50 flex items-center justify-center mx-auto mb-3">
                    <FileText className="w-6 h-6 text-muted-foreground" />
                  </div>
                  <p className="text-sm text-muted-foreground">No submissions yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {submissions.slice(0, 5).map((submission) => (
                    <div key={submission.id} className="flex items-center justify-between p-3 rounded-xl bg-muted/30">
                      <div>
                        <p className="font-medium text-foreground text-sm">{submission.form_type}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(submission.created_at).toLocaleDateString()}
                        </p>
                      </div>
                      {getStatusBadge(submission.status)}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorDashboard;