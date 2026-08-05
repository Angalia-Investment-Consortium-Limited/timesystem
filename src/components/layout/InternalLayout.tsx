import { useState } from "react";
import { Outlet, useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, Users, FolderKanban, Settings, LogOut, Bell, Search, Map, Menu, X, Database, Upload, Wand2, Activity } from "lucide-react";

export const InternalLayout = () => {
  const { user, userProfile, roles, hasPermission, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const navItems = [];
  
  if (hasPermission("Dashboard", "view")) {
    navItems.push({ icon: LayoutDashboard, label: "Dashboard", href: "/admin/dashboard" });
  }
  if (hasPermission("Projects", "view")) {
    navItems.push({ icon: FolderKanban, label: "Projects", href: "/admin/projects" });
    navItems.push({ icon: Map, label: "GIS Mapping", href: "/admin/gis" });
    navItems.push({ icon: Activity, label: "Monitoring", href: "/admin/monitoring" });
  }
  if (hasPermission("Investors", "view")) {
    navItems.push({ icon: Users, label: "Investors", href: "/admin/investors" });
  }
  // Sprint 5 Additions
  if (hasPermission("Projects", "view")) { // Or a specific permission
    navItems.push({ icon: Bell, label: "Communications", href: "/admin/communications" });
    navItems.push({ icon: FolderKanban, label: "Documents", href: "/admin/documents" });
    navItems.push({ icon: Activity, label: "Compliance", href: "/admin/compliance" });
    navItems.push({ icon: LayoutDashboard, label: "Reports", href: "/admin/reports" });
  }
  if (hasPermission("Administration", "view")) {
    navItems.push({ icon: Users, label: "User Management", href: "/admin/users" });
    navItems.push({ icon: Database, label: "Organization", href: "/admin/organization" });
  }
  if (hasPermission("Settings", "view")) {
    navItems.push({ icon: Database, label: "Master Data", href: "/admin/master-data" });
    navItems.push({ icon: Upload, label: "Data Import", href: "/admin/import" });
    navItems.push({ icon: Wand2, label: "Generators", href: "/admin/generators" });
    navItems.push({ icon: Settings, label: "Settings", href: "/admin/settings" });
  }
  
  const displayRole = roles.length > 0 ? roles[0].name : "Internal User";

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation */}
      <header className="bg-primary text-primary-foreground border-b border-primary/20 shadow-sm sticky top-0 z-30">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                className="md:hidden p-1 -ml-1 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <img 
                src="/tanzania-coat-of-arms.svg" 
                alt="Coat of Arms" 
                className="h-8 brightness-0 invert hidden sm:block"
              />
              <span className="font-bold text-xl tracking-tight">TIME System</span>
            </div>
            
            <div className="flex-1 max-w-lg px-8 hidden md:block">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-primary-foreground/50" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-10 pr-3 py-2 border border-primary-foreground/20 rounded-md leading-5 bg-primary-foreground/10 text-primary-foreground placeholder-primary-foreground/50 focus:outline-none focus:bg-primary-foreground/20 sm:text-sm transition-colors"
                  placeholder="Search investments, investors, documents..."
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                className="p-1 rounded-full text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10 transition-colors relative"
                onClick={() => navigate("/admin/notifications")}
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-primary"></span>
              </button>
              
              <div className="flex items-center gap-2 border-l border-primary-foreground/20 pl-4">
                <div className="text-sm text-right hidden sm:block">
                  <p className="font-medium">{userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : user?.email}</p>
                  <p className="text-primary-foreground/70 text-xs">{displayRole}</p>
                </div>
                <Link to="/admin/profile" className="h-8 w-8 rounded-full bg-primary-foreground/20 flex items-center justify-center font-bold hover:bg-primary-foreground/30 transition-colors cursor-pointer">
                  {userProfile?.firstName?.charAt(0) || user?.email?.charAt(0)?.toUpperCase()}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 flex flex-col shadow-sm">
          <nav className="px-2 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.href);
              
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`group flex items-center px-2 py-2 text-base font-medium rounded-md transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? "text-primary" : "text-slate-400 group-hover:text-slate-500"}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-slate-200">
            <Button 
              variant="outline" 
              className="w-full justify-start text-slate-600 border-slate-200 hover:bg-slate-50"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col">
          <nav className="flex-1 px-2 py-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname.startsWith(item.href);
              
              return (
                <Link
                  key={item.label}
                  to={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? "text-primary" : "text-slate-400 group-hover:text-slate-500"}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          
          <div className="p-4 border-t border-slate-200">
            <Button 
              variant="outline" 
              className="w-full justify-start text-slate-600 border-slate-200 hover:bg-slate-50"
              onClick={handleLogout}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
