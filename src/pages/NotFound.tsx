import { Link } from "react-router-dom";
import { Home } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

      <div className="text-center px-4 relative z-10">
        <h1 className="font-heading text-8xl md:text-9xl font-bold text-gradient mb-4">404</h1>
        <h2 className="font-heading text-2xl font-bold text-foreground mb-4">Page Not Found</h2>
        <p className="text-muted-foreground text-lg mb-8">The page you're looking for doesn't exist.</p>
        <Link to="/" className="btn-neon inline-flex items-center gap-2">
          <Home className="w-5 h-5" />
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
