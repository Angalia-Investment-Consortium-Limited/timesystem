import React, { useState } from "react";
import { 
  Bell, FileText, Activity, ShieldAlert, 
  Calendar, CheckCircle2, AlertCircle, Trash2, Check
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Notification = {
  id: string;
  title: string;
  message: string;
  type: "project" | "monitoring" | "certificate" | "document" | "compliance" | "meeting" | "announcement";
  date: string;
  isRead: boolean;
};

export const NotificationCenter = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "Environmental Permit Expiring Soon",
      message: "Your Environmental Permit for Mwanza Agro-Processing Plant will expire in 14 days. Please initiate renewal.",
      type: "compliance",
      date: "2 hours ago",
      isRead: false
    },
    {
      id: "2",
      title: "Q3 Monitoring Report Published",
      message: "The monitoring report for Q3 2026 has been published by your assigned officer.",
      type: "monitoring",
      date: "Yesterday",
      isRead: false
    },
    {
      id: "3",
      title: "New Tax Incentives Circular",
      message: "A new circular regarding corporate tax incentives for the manufacturing sector is available in your Message Center.",
      type: "announcement",
      date: "Yesterday",
      isRead: true
    },
    {
      id: "4",
      title: "Site Visit Confirmation",
      message: "Your site visit for Oct 20th has been confirmed. Please see your messages for details.",
      type: "meeting",
      date: "Oct 12, 2026",
      isRead: true
    },
    {
      id: "5",
      title: "Annual Compliance Summary Available",
      message: "Your 2025 Annual Compliance Summary has been generated and is ready for download.",
      type: "document",
      date: "Oct 10, 2026",
      isRead: true
    }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "compliance": return <ShieldAlert className="h-5 w-5 text-amber-500" />;
      case "monitoring": return <Activity className="h-5 w-5 text-purple-500" />;
      case "announcement": return <Bell className="h-5 w-5 text-blue-500" />;
      case "meeting": return <Calendar className="h-5 w-5 text-emerald-500" />;
      case "document": return <FileText className="h-5 w-5 text-slate-500" />;
      case "certificate": return <CheckCircle2 className="h-5 w-5 text-green-500" />;
      default: return <AlertCircle className="h-5 w-5 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
            Notifications 
            {unreadCount > 0 && (
              <Badge className="bg-blue-600 hover:bg-blue-700">{unreadCount} New</Badge>
            )}
          </h1>
          <p className="text-slate-500 mt-1">Updates and alerts regarding your portfolio.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
            <Check className="mr-2 h-4 w-4" /> Mark all as read
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="border-b border-slate-100 dark:border-slate-800 pb-4">
          <CardTitle className="text-lg">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {notifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-4 flex gap-4 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/50 ${
                  !notification.isRead ? "bg-blue-50/50 dark:bg-blue-900/10" : ""
                }`}
              >
                <div className="mt-1 bg-white dark:bg-slate-800 p-2 rounded-full border shadow-sm shrink-0 h-10 w-10 flex items-center justify-center">
                  {getIcon(notification.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`text-sm ${!notification.isRead ? "font-bold text-slate-900 dark:text-white" : "font-medium text-slate-700 dark:text-slate-200"}`}>
                      {notification.title}
                    </h4>
                    <span className="text-xs text-slate-500 whitespace-nowrap ml-4">{notification.date}</span>
                  </div>
                  <p className={`text-sm ${!notification.isRead ? "text-slate-700 dark:text-slate-300" : "text-slate-500"}`}>
                    {notification.message}
                  </p>
                </div>
                {!notification.isRead && (
                  <div className="flex items-center">
                    <div className="h-2 w-2 bg-blue-600 rounded-full"></div>
                  </div>
                )}
              </div>
            ))}
            {notifications.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                <Bell className="h-12 w-12 mx-auto text-slate-300 mb-3" />
                <p>You have no notifications at this time.</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
