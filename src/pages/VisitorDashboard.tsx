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
  BookOpen
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useScrollAnimation, getAnimationClasses } from "@/hooks/useScrollAnimation";

interface FormSubmission {
  id: string;
  form_type: string;
  data: Record<string, unknown>;
  status: string;
  created_at: string;
}

interface FranchiseApplication {
  id: string;
  name: string;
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
  
  const { ref: headerRef, isVisible: headerVisible } = useScrollAnimation({ threshold: 0.1 });
  const { ref: statsRef, isVisible: statsVisible } = useScrollAnimation({ threshold: 0.1 });

  // Redirect if not logged in
  useEffect(() => {
    if (!loading && !user) {
      navigate("/auth");
    }
  }, [user, loading, navigate]);

  // Fetch user data
  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      try {
        // Fetch form submissions
        const { data: submissionsData } = await supabase
          .from("form_submissions")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        // Fetch franchise applications
        const { data: franchiseData } = await supabase
          .from("franchise_applications")
          .select("*")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        // Fetch enquiries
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
    const statusConfig: Record<string, { color: string; icon: React.ReactNode }> = {
      pending: { color: "bg-warning/20 text-warning", icon: <Clock className="w-3 h-3" /> },
      approved: { color: "bg-success/20 text-success", icon: <CheckCircle className="w-3 h-3" /> },
      completed: { color: "bg-success/20 text-success", icon: <CheckCircle className="w-3 h-3" /> },
      rejected: { color: "bg-destructive/20 text-destructive", icon: <AlertCircle className="w-3 h-3" /> },
      new: { color: "bg-primary/20 text-primary", icon: <Clock className="w-3 h-3" /> },
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${config.color}`}>
        {config.icon}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading || dataLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2">
              <h1 className="font-heading text-xl font-bold text-gradient">TNCS</h1>
            </Link>
            
            <div className="flex items-center gap-4">
              <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
                <Home className="w-5 h-5" />
              </Link>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div 
          ref={headerRef as React.RefObject<HTMLDivElement>}
          className={`mb-8 ${getAnimationClasses(headerVisible, "fade-up")}`}
        >
          <div className="glass-card p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center border-2 border-primary/50 overflow-hidden">
                {profile?.avatar_url ? (
                  <img 
                    src={profile.avatar_url} 
                    alt={profile.name} 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-10 h-10 text-primary" />
                )}
              </div>
              
              {/* Info */}
              <div className="flex-1">
                <h1 className="font-heading text-2xl md:text-3xl font-bold text-foreground mb-2">
                  Welcome back, {profile?.name || "User"}!
                </h1>
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-primary" />
                    {profile?.email || user?.email}
                  </span>
                  {profile?.phone && (
                    <span className="flex items-center gap-1.5">
                      <Phone className="w-4 h-4 text-primary" />
                      {profile.phone}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-primary" />
                    Member since {new Date(profile?.created_at || "").toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Link to="/visitor/profile">
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Profile
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div 
          ref={statsRef as React.RefObject<HTMLDivElement>}
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 ${getAnimationClasses(statsVisible, "fade-up")}`}
        >
          <div className="glass-card p-6 text-center">
            <FileText className="w-8 h-8 text-primary mx-auto mb-3" />
            <div className="font-heading text-2xl font-bold text-foreground">{submissions.length}</div>
            <div className="text-sm text-muted-foreground">Form Submissions</div>
          </div>
          <div className="glass-card p-6 text-center">
            <Building2 className="w-8 h-8 text-secondary mx-auto mb-3" />
            <div className="font-heading text-2xl font-bold text-foreground">{franchiseApps.length}</div>
            <div className="text-sm text-muted-foreground">Franchise Applications</div>
          </div>
          <div className="glass-card p-6 text-center">
            <BookOpen className="w-8 h-8 text-success mx-auto mb-3" />
            <div className="font-heading text-2xl font-bold text-foreground">{enquiries.length}</div>
            <div className="text-sm text-muted-foreground">Course Enquiries</div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Enquiries */}
          <div className="glass-card p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-primary" />
              Course Enquiries
            </h2>
            
            {enquiries.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No enquiries yet</p>
                <Link to="/enquiry" className="text-primary hover:underline text-sm mt-2 inline-block">
                  Submit an enquiry →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {enquiries.slice(0, 5).map((enquiry) => (
                  <div key={enquiry.id} className="p-4 bg-muted/30 rounded-lg border border-border/50">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-foreground">{enquiry.course || "General Enquiry"}</span>
                      {getStatusBadge(enquiry.status)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(enquiry.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Franchise Applications */}
          <div className="glass-card p-6">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-secondary" />
              Franchise Applications
            </h2>
            
            {franchiseApps.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No applications yet</p>
                <Link to="/franchise" className="text-primary hover:underline text-sm mt-2 inline-block">
                  Apply for franchise →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {franchiseApps.slice(0, 5).map((app) => (
                  <div key={app.id} className="p-4 bg-muted/30 rounded-lg border border-border/50">
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-medium text-foreground">{app.city}, {app.state}</span>
                      {getStatusBadge(app.status)}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Applied on {new Date(app.created_at).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Submissions */}
          <div className="glass-card p-6 lg:col-span-2">
            <h2 className="font-heading text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-warning" />
              Recent Form Submissions
            </h2>
            
            {submissions.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No form submissions yet</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/50">
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Form Type</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Status</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {submissions.slice(0, 10).map((submission) => (
                      <tr key={submission.id} className="border-b border-border/30">
                        <td className="py-3 px-4 text-foreground">{submission.form_type}</td>
                        <td className="py-3 px-4">{getStatusBadge(submission.status)}</td>
                        <td className="py-3 px-4 text-muted-foreground text-sm">
                          {new Date(submission.created_at).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 glass-card p-6">
          <h2 className="font-heading text-lg font-semibold text-foreground mb-4">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link to="/courses">
              <Button variant="outline">
                <BookOpen className="w-4 h-4 mr-2" />
                Browse Courses
              </Button>
            </Link>
            <Link to="/enquiry">
              <Button variant="outline">
                <FileText className="w-4 h-4 mr-2" />
                Submit Enquiry
              </Button>
            </Link>
            <Link to="/franchise">
              <Button variant="outline">
                <Building2 className="w-4 h-4 mr-2" />
                Franchise Enquiry
              </Button>
            </Link>
            <Link to="/verify">
              <Button variant="outline">
                <CheckCircle className="w-4 h-4 mr-2" />
                Verify Certificate
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisitorDashboard;
