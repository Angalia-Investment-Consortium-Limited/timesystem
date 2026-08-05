import { useState } from "react";
import { PersistentNotification } from "../../types/enterprise";
import { Bell, CheckCircle2, AlertCircle, Info, Archive, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

export const NotificationCenter = () => {
  const [notifications, setNotifications] = useState<PersistentNotification[]>([
    {
      id: "notif_1",
      userId: "user_123",
      title: "New Project Submitted",
      message: "The 'Dodoma Solar Plant' project has been submitted for review.",
      type: "info",
      isRead: false,
      link: "/admin/projects/proj_dodoma",
      createdAt: Date.now() - 1000 * 60 * 10,
      updatedAt: Date.now(),
      isDeleted: false
    },
    {
      id: "notif_2",
      userId: "user_123",
      title: "System Maintenance",
      message: "Scheduled downtime on Saturday at 2:00 AM UTC for 2 hours.",
      type: "warning",
      isRead: false,
      createdAt: Date.now() - 1000 * 60 * 60 * 5,
      updatedAt: Date.now(),
      isDeleted: false
    },
    {
      id: "notif_3",
      userId: "user_123",
      title: "Import Completed",
      message: "Successfully imported 45 investor records from Excel.",
      type: "success",
      isRead: true,
      createdAt: Date.now() - 1000 * 60 * 60 * 24,
      updatedAt: Date.now(),
      isDeleted: false
    }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, isRead: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "success": return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "warning": return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case "error": return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <Info className="w-5 h-5 text-blue-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 flex items-center gap-3">
            <Bell className="w-8 h-8 text-primary" />
            Notifications
            {unreadCount > 0 && (
              <span className="bg-primary text-primary-foreground text-sm py-1 px-2.5 rounded-full ml-2">
                {unreadCount} new
              </span>
            )}
          </h1>
          <p className="text-slate-500 mt-2">View alerts, system updates, and workflow tasks.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={markAllAsRead}>
            <CheckCircle2 className="w-4 h-4 mr-2" /> Mark all read
          </Button>
          <Button variant="outline">
            <Archive className="w-4 h-4 mr-2" /> Archive
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        {notifications.length === 0 ? (
          <div className="p-8 text-center text-slate-500">
            <Bell className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <p>You're all caught up!</p>
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {notifications.map((notif) => (
              <li 
                key={notif.id} 
                className={`p-4 transition-colors hover:bg-slate-50 flex gap-4 ${!notif.isRead ? 'bg-primary/5' : ''}`}
              >
                <div className="mt-1 shrink-0">
                  {getIcon(notif.type)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className={`text-sm font-medium ${!notif.isRead ? 'text-slate-900 font-bold' : 'text-slate-700'}`}>
                      {notif.title}
                    </h4>
                    <span className="text-xs text-slate-400 shrink-0">
                      {formatDistanceToNow(notif.createdAt, { addSuffix: true })}
                    </span>
                  </div>
                  <p className={`text-sm ${!notif.isRead ? 'text-slate-700' : 'text-slate-500'}`}>
                    {notif.message}
                  </p>
                  {notif.link && (
                    <div className="pt-2">
                      <Button variant="link" className="h-auto p-0 text-primary">
                        View Details
                      </Button>
                    </div>
                  )}
                </div>
                <div className="shrink-0 flex items-center gap-2 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                  {!notif.isRead && (
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500" onClick={() => markAsRead(notif.id)} title="Mark as read">
                      <CheckCircle2 className="w-4 h-4" />
                    </Button>
                  )}
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-500 hover:text-red-600" onClick={() => deleteNotification(notif.id)} title="Delete">
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
