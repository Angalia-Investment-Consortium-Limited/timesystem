import { useState } from "react";
import { Outlet, useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LayoutDashboard, FileText, MessageSquare, Settings, LogOut, Bell, Building, Menu, X } from "lucide-react";

export const InvestorLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/investor/dashboard" },
    { icon: Building, label: "My Projects", href: "/investor/projects" },
    { icon: FileText, label: "Compliance & Docs", href: "/investor/compliance" },
    { icon: MessageSquare, label: "Messages", href: "/investor/messages" },
    { icon: FileText, label: "Service Requests", href: "/investor/service-requests" },
    { icon: Settings, label: "Company Profile", href: "/investor/profile" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Navigation */}
      <header className="bg-secondary text-secondary-foreground border-b border-secondary/20 shadow-sm sticky top-0 z-30">
        <div className="px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <button
                className="md:hidden p-1 -ml-1 text-white/80 hover:text-white transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
              <div className="bg-white/20 p-1.5 rounded-md hidden sm:block">
                <Building className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-white">Investor Portal</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors">
                <Bell className="h-5 w-5" />
              </button>
              
              <div className="flex items-center gap-2 border-l border-white/20 pl-4">
                <div className="text-sm text-right text-white hidden sm:block">
                  <p className="font-medium">{user?.email}</p>
                  <p className="text-white/80 text-xs">ACME Corp Ltd.</p>
                </div>
                <div className="h-8 w-8 rounded-full bg-white text-secondary flex items-center justify-center font-bold">
                  {user?.email?.charAt(0).toUpperCase()}
                </div>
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
                      ? "bg-secondary/10 text-secondary"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? "text-secondary" : "text-slate-400 group-hover:text-slate-500"}`} />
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
                      ? "bg-secondary/10 text-secondary"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <Icon className={`mr-3 h-5 w-5 flex-shrink-0 ${isActive ? "text-secondary" : "text-slate-400 group-hover:text-slate-500"}`} />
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
        <main className="flex-1 overflow-y-auto bg-slate-50">
          <div className="py-6 px-4 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};
