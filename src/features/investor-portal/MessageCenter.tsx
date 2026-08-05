import React, { useState } from "react";
import { 
  Mail, MessageSquare, Bell, Calendar, 
  FileText, Paperclip, Download, Printer, 
  Search, Filter, Star, Info, Reply, Plus,
  ChevronRight, Circle
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

type Message = {
  id: string;
  title: string;
  sender: string;
  date: string;
  priority: "High" | "Normal" | "Low";
  status: "Read" | "Unread" | "Archived";
  category: "Announcement" | "Notice" | "Circular" | "Newsletter" | "Meeting Invitation" | "Event Invitation" | "Monitoring Update" | "Compliance Alert";
  content: string;
  attachments?: { name: string; size: string }[];
};

export const MessageCenter = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null);

  const filters = ["All", "Unread", "Important", "Monitoring", "Compliance", "Meetings", "Archived"];

  const messages: Message[] = [
    {
      id: "1",
      title: "New Tax Incentives Circular for 2026",
      sender: "TISEZA Policy Dept",
      date: "Today, 10:30 AM",
      priority: "High",
      status: "Unread",
      category: "Circular",
      content: "Please be informed of the revised tax incentive structures applicable to domestic investors in the manufacturing sector. The attached circular details the changes effective immediately.",
      attachments: [{ name: "Circular_04_2026.pdf", size: "2.4 MB" }]
    },
    {
      id: "2",
      title: "Notice: Scheduled System Maintenance",
      sender: "IT Support",
      date: "Yesterday, 2:15 PM",
      priority: "Normal",
      status: "Unread",
      category: "Notice",
      content: "The Investor Portal will undergo scheduled maintenance on Saturday, Oct 24th from 2:00 AM to 4:00 AM EAT. During this time, the portal will be unavailable."
    },
    {
      id: "3",
      title: "Q3 Monitoring Site Visit Confirmation",
      sender: "Jane Doe (Monitoring Officer)",
      date: "Oct 12, 2026",
      priority: "High",
      status: "Read",
      category: "Monitoring Update",
      content: "This message confirms our scheduled site visit for the Mwanza Agro-Processing Plant on October 20th. Please ensure all requested documentation is available.",
      attachments: [{ name: "Site_Visit_Agenda.pdf", size: "1.1 MB" }]
    },
    {
      id: "4",
      title: "Quarterly Newsletter - Q3 2026",
      sender: "TISEZA Communications",
      date: "Oct 01, 2026",
      priority: "Normal",
      status: "Read",
      category: "Newsletter",
      content: "Read about the latest developments, success stories, and upcoming events in the Tanzanian investment landscape.",
      attachments: [{ name: "TISEZA_Newsletter_Q3.pdf", size: "5.6 MB" }]
    },
    {
      id: "5",
      title: "Warning: Expiring Certificates",
      sender: "Compliance Team",
      date: "Sep 28, 2026",
      priority: "High",
      status: "Read",
      category: "Compliance Alert",
      content: "Your Environmental Clearance Certificate is expiring in 30 days. Please initiate the renewal process immediately to avoid penalties."
    }
  ];

  const getCategoryIcon = (category: string) => {
    switch(category) {
      case "Announcement":
      case "Circular": return <Bell className="h-4 w-4" />;
      case "Notice": return <Info className="h-4 w-4" />;
      case "Meeting Invitation": 
      case "Event Invitation": return <Calendar className="h-4 w-4" />;
      case "Monitoring Update": return <FileText className="h-4 w-4" />;
      default: return <Mail className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6 max-w-[1600px] mx-auto p-4 md:p-8 h-[calc(100vh-64px)] flex flex-col">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Message Center</h1>
          <p className="text-slate-500 mt-1">Official communications and notices from TISEZA.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative w-64 hidden md:block">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input type="search" placeholder="Search messages..." className="pl-9 bg-white dark:bg-slate-900" />
          </div>
          <Button disabled className="opacity-80">
            <Plus className="mr-2 h-4 w-4" /> Compose
          </Button>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-3 rounded-lg flex items-start gap-3 border border-blue-100 dark:border-blue-800 shrink-0">
        <Info className="h-5 w-5 shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium">Communication Update</p>
          <p>Two-way communication (Reply and conversation threads) is scheduled for a future update. Currently, this inbox is for receiving official notices.</p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
        {/* Filters Sidebar */}
        <div className="lg:col-span-2 hidden lg:flex flex-col gap-2 overflow-y-auto">
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex items-center justify-between px-3 py-2 rounded-md text-sm transition-colors ${
                activeFilter === filter 
                  ? "bg-slate-200 dark:bg-slate-800 font-medium text-slate-900 dark:text-white" 
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800/50"
              }`}
            >
              {filter}
              {filter === "Unread" && <Badge className="ml-2 bg-blue-600">2</Badge>}
            </button>
          ))}
        </div>

        {/* Message List */}
        <div className="lg:col-span-4 lg:col-start-3 border rounded-xl bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
          <div className="p-3 border-b flex justify-between items-center bg-slate-50 dark:bg-slate-900">
            <span className="font-medium text-sm text-slate-700 dark:text-slate-300">Inbox</span>
            <Button variant="ghost" size="sm" className="h-8"><Filter className="h-4 w-4 mr-2"/> Sort</Button>
          </div>
          <div className="overflow-y-auto flex-1 p-2 space-y-1">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                onClick={() => setSelectedMessage(msg)}
                className={`p-3 rounded-lg cursor-pointer transition-colors border ${
                  selectedMessage?.id === msg.id 
                    ? "bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800" 
                    : msg.status === "Unread" 
                      ? "bg-white border-slate-200 dark:bg-slate-900 dark:border-slate-800" 
                      : "bg-slate-50/50 border-transparent dark:bg-slate-900/50"
                } hover:border-blue-200 dark:hover:border-blue-800`}
              >
                <div className="flex justify-between items-start mb-1 gap-2">
                  <div className="flex items-center gap-2 overflow-hidden">
                    {msg.status === "Unread" && <Circle className="h-2 w-2 fill-blue-600 text-blue-600 shrink-0" />}
                    <span className="font-semibold text-sm truncate text-slate-900 dark:text-slate-100">{msg.sender}</span>
                  </div>
                  <span className="text-xs text-slate-500 whitespace-nowrap">{msg.date}</span>
                </div>
                <p className={`text-sm truncate mb-1 ${msg.status === "Unread" ? "font-medium text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>
                  {msg.title}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="outline" className="text-[10px] h-5 px-1.5 flex gap-1 items-center bg-white dark:bg-slate-800">
                    {getCategoryIcon(msg.category)} {msg.category}
                  </Badge>
                  {msg.priority === "High" && <Badge className="text-[10px] h-5 px-1.5 bg-red-100 text-red-800 hover:bg-red-100 border-red-200">Important</Badge>}
                  {msg.attachments && <Paperclip className="h-3.5 w-3.5 text-slate-400 ml-auto" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Preview Panel */}
        <div className="lg:col-span-6 border rounded-xl bg-white dark:bg-slate-900 overflow-hidden flex flex-col">
          {selectedMessage ? (
            <div className="flex flex-col h-full">
              {/* Toolbar */}
              <div className="p-3 border-b flex justify-between items-center bg-slate-50 dark:bg-slate-900 shrink-0">
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" disabled className="text-slate-400"><Reply className="h-4 w-4 mr-2"/> Reply</Button>
                  <Button variant="ghost" size="sm" onClick={() => alert("Message archived")}><FileText className="h-4 w-4 mr-2" /> Archive</Button>
                </div>
                <div className="flex gap-2">
                  <Button variant="ghost" size="icon"><Printer className="h-4 w-4"/></Button>
                </div>
              </div>

              {/* Message Header */}
              <div className="p-6 border-b shrink-0">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">{selectedMessage.title}</h2>
                  <Badge variant="outline">{selectedMessage.category}</Badge>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold">
                    {selectedMessage.sender.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-sm text-slate-900 dark:text-slate-100">{selectedMessage.sender}</p>
                    <p className="text-xs text-slate-500">{selectedMessage.date}</p>
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="p-6 overflow-y-auto flex-1 text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                {selectedMessage.content}
              </div>

              {/* Attachments */}
              {selectedMessage.attachments && (
                <div className="p-6 border-t bg-slate-50 dark:bg-slate-900 shrink-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-3 flex items-center gap-2">
                    <Paperclip className="h-4 w-4" /> Attachments ({selectedMessage.attachments.length})
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {selectedMessage.attachments.map((att, idx) => (
                      <div key={idx} className="flex items-center p-2 rounded border bg-white dark:bg-slate-800 gap-3 hover:border-blue-300 transition-colors cursor-pointer group">
                        <div className="p-2 bg-slate-100 dark:bg-slate-700 rounded">
                          <FileText className="h-5 w-5 text-slate-500" />
                        </div>
                        <div>
                          <p className="text-sm font-medium group-hover:text-blue-600 transition-colors">{att.name}</p>
                          <p className="text-xs text-slate-500">{att.size}</p>
                        </div>
                        <Button variant="ghost" size="icon" className="ml-2 h-8 w-8"><Download className="h-4 w-4"/></Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-slate-500 p-6 text-center">
              <MessageSquare className="h-16 w-16 text-slate-200 dark:text-slate-800 mb-4" />
              <p className="text-lg font-medium text-slate-900 dark:text-slate-100">No message selected</p>
              <p className="text-sm mt-1">Select a message from the list to view its contents.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
