import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-3xl w-full text-center space-y-8">
        <div className="space-y-4">
          <img 
            src="/tanzania-coat-of-arms.svg" 
            alt="Tanzania Coat of Arms" 
            className="h-24 mx-auto mb-6 drop-shadow-md"
          />
          <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">
            TISEZA
          </h1>
          <h2 className="text-xl md:text-2xl text-slate-600 font-medium">
            Investment Monitoring & Evaluation System (TIME)
          </h2>
          <p className="text-slate-500 max-w-xl mx-auto mt-4">
            A comprehensive enterprise platform for investment intelligence, monitoring, and decision support in Tanzania.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-12 max-w-2xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center gap-4 hover:shadow-md transition-shadow h-full">
            <div className="h-16 w-16 bg-blue-50 text-primary rounded-full flex items-center justify-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-800">Internal Portal</h3>
            <p className="text-sm text-slate-500 text-center flex-grow">
              For TISEZA officers, management, and authorized government personnel.
            </p>
            <Button 
              className="w-full mt-auto bg-primary hover:bg-primary/90 text-white"
              onClick={() => navigate("/login/internal")}
            >
              Staff Login
            </Button>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 flex flex-col items-center gap-4 hover:shadow-md transition-shadow h-full">
            <div className="h-16 w-16 bg-teal-50 text-secondary rounded-full flex items-center justify-center mb-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12h20"/><path d="M12 2v20"/><path d="m4.93 4.93 14.14 14.14"/><path d="m19.07 4.93-14.14 14.14"/></svg>
            </div>
            <h3 className="text-xl font-semibold text-slate-800">Investor Portal</h3>
            <p className="text-sm text-slate-500 text-center flex-grow">
              For registered investors to manage projects, compliance, and communications.
            </p>
            <Button 
              className="w-full mt-auto bg-secondary hover:bg-secondary/90 text-white"
              onClick={() => navigate("/login/investor")}
            >
              Investor Login
            </Button>
          </div>
        </div>
        
        <div className="pt-12 text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} Tanzania Investment and Special Economic Zones Authority</p>
          <p>Version 2.0.0</p>
        </div>
      </div>
    </div>
  );
};
