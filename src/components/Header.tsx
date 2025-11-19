import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useEffect, useState } from "react";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState<any>(null);

  useEffect(() => {
    const user = localStorage.getItem("currentUser");
    if (user) {
      setCurrentUser(JSON.parse(user));
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
    navigate("/");
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-header text-header-foreground shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link to="/" className="text-2xl font-semibold tracking-wide hover:opacity-90 transition-opacity">
            Mkhondo Community Portal
          </Link>
          
          <nav className="flex flex-wrap items-center justify-center gap-4 md:gap-6">
            <Link 
              to="/" 
              className={`font-light transition-colors hover:text-primary ${isActive("/") ? "text-primary font-medium" : ""}`}
            >
              Home
            </Link>
            <Link 
              to="/opportunities" 
              className={`font-light transition-colors hover:text-primary ${isActive("/opportunities") ? "text-primary font-medium" : ""}`}
            >
              Opportunities
            </Link>
            
            {currentUser ? (
              <>
                {currentUser.role === "admin" ? (
                  <Link 
                    to="/admin" 
                    className={`font-light transition-colors hover:text-primary ${isActive("/admin") ? "text-primary font-medium" : ""}`}
                  >
                    Admin Panel
                  </Link>
                ) : (
                  <Link 
                    to="/dashboard" 
                    className={`font-light transition-colors hover:text-primary ${isActive("/dashboard") ? "text-primary font-medium" : ""}`}
                  >
                    Dashboard
                  </Link>
                )}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={handleLogout}
                  className="text-header-foreground hover:text-primary hover:bg-header/80"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className={`font-light transition-colors hover:text-primary ${isActive("/login") ? "text-primary font-medium" : ""}`}
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className={`font-light transition-colors hover:text-primary ${isActive("/register") ? "text-primary font-medium" : ""}`}
                >
                  Register
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
