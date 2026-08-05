import React, { useState } from "react";
import { Link } from "react-router-dom";
import { 
  Search, FolderKanban, FileText, MessageSquare, 
  Activity, Briefcase, Bell, ChevronRight, X
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type SearchResult = {
  id: string;
  type: "project" | "document" | "message" | "report" | "certificate" | "announcement";
  title: string;
  subtitle: string;
  link: string;
  date?: string;
};

export const InvestorSearch = () => {
  const [query, setQuery] = useState("");
  
  const allResults: SearchResult[] = [
    { id: "1", type: "project", title: "Mwanza Agro-Processing Plant", subtitle: "Active • Mwanza Region", link: "/investor/projects/proj-1" },
    { id: "2", type: "project", title: "Dodoma Logistics Hub", subtitle: "Active • Dodoma Region", link: "/investor/projects/proj-2" },
    { id: "3", type: "certificate", title: "TIC Investment Certificate - TanAgro", subtitle: "Issued Jun 15, 2024", link: "/investor/downloads" },
    { id: "4", type: "document", title: "Environmental Clearance Certificate", subtitle: "Valid until Nov 20, 2026", link: "/investor/downloads" },
    { id: "5", type: "report", title: "Q3 2026 Monitoring Report", subtitle: "Mwanza Agro-Processing Plant", link: "/investor/projects/proj-1", date: "Oct 15, 2026" },
    { id: "6", type: "message", title: "New Tax Incentives Circular for 2026", subtitle: "TISEZA Policy Dept", link: "/investor/messages", date: "Today" },
    { id: "7", type: "announcement", title: "Invitation: Annual Investors Forum", subtitle: "Events Management", link: "/investor/messages", date: "Sep 28, 2026" },
  ];

  const filteredResults = query.length > 2 
    ? allResults.filter(r => 
        r.title.toLowerCase().includes(query.toLowerCase()) || 
        r.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const getIcon = (type: string) => {
    switch (type) {
      case "project": return <FolderKanban className="h-5 w-5 text-blue-500" />;
      case "certificate": return <Briefcase className="h-5 w-5 text-emerald-500" />;
      case "document": return <FileText className="h-5 w-5 text-slate-500" />;
      case "report": return <Activity className="h-5 w-5 text-purple-500" />;
      case "message": return <MessageSquare className="h-5 w-5 text-indigo-500" />;
      case "announcement": return <Bell className="h-5 w-5 text-amber-500" />;
      default: return <Search className="h-5 w-5 text-slate-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-6">Search</h1>
        
        <div className="relative">
          <Search className="absolute left-4 top-4 h-5 w-5 text-slate-400" />
          <Input 
            type="search" 
            placeholder="Search projects, documents, messages, reports..." 
            className="pl-12 h-14 text-lg bg-white dark:bg-slate-900 shadow-sm rounded-xl"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button 
              onClick={() => setQuery("")}
              className="absolute right-4 top-4 text-slate-400 hover:text-slate-600"
            >
              <X className="h-5 w-5" />
            </button>
          )}
        </div>
        
        {query.length > 0 && query.length < 3 && (
          <p className="text-sm text-slate-500 mt-3 ml-2">Type at least 3 characters to search...</p>
        )}
      </div>

      {query.length >= 3 && (
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-between items-center">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
              {filteredResults.length} {filteredResults.length === 1 ? 'result' : 'results'} found for "{query}"
            </span>
          </div>
          
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredResults.map(result => (
              <Link 
                key={result.id} 
                to={result.link}
                className="flex items-center p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group"
              >
                <div className="h-10 w-10 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mr-4 group-hover:scale-110 transition-transform">
                  {getIcon(result.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="text-base font-medium text-slate-900 dark:text-white truncate group-hover:text-blue-600 transition-colors">
                      {result.title}
                    </h4>
                    {result.date && (
                      <span className="text-xs text-slate-400 whitespace-nowrap ml-2 hidden sm:inline-block">
                        {result.date}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5 capitalize bg-slate-50 dark:bg-slate-800">
                      {result.type}
                    </Badge>
                    <p className="text-sm text-slate-500 truncate">{result.subtitle}</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-slate-300 group-hover:text-blue-500 transition-colors ml-4 shrink-0" />
              </Link>
            ))}
            
            {filteredResults.length === 0 && (
              <div className="p-12 text-center">
                <Search className="h-12 w-12 mx-auto text-slate-200 dark:text-slate-700 mb-4" />
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">No results found</h3>
                <p className="text-slate-500">We couldn't find anything matching "{query}". Try adjusting your search terms.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
