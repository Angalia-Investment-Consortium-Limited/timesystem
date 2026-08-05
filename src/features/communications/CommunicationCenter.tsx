import { useState } from "react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Send, 
  Mail, 
  MessageSquare, 
  Megaphone, 
  FileText,
  Clock,
  Search,
  Plus
} from "lucide-react";
import { MessageBuilder } from "./MessageBuilder";
import { MessageTemplates } from "./MessageTemplates";

// Mock data
const mockMessages = [
  { id: "1", title: "Q3 Compliance Deadline Approaching", type: "notice", status: "sent", date: "2026-08-05T10:00:00Z", audience: "All Investors" },
  { id: "2", title: "New Environmental Policy Update", type: "policy_update", status: "draft", date: "2026-08-10T10:00:00Z", audience: "Manufacturing Sector" },
  { id: "3", title: "Annual Investment Summit 2026", type: "event_invitation", status: "scheduled", date: "2026-09-01T09:00:00Z", audience: "Foreign Investors" },
];

export function CommunicationCenter() {
  const [activeTab, setActiveTab] = useState("overview");
  const [isComposing, setIsComposing] = useState(false);

  if (isComposing) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Compose Message</h2>
            <p className="text-muted-foreground">Create and send targeted communications to investors.</p>
          </div>
          <Button variant="outline" onClick={() => setIsComposing(false)}>Cancel</Button>
        </div>
        <MessageBuilder onComplete={() => setIsComposing(false)} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Communication Center</h2>
          <p className="text-muted-foreground">Manage enterprise communications, notices, and announcements.</p>
        </div>
        <Button onClick={() => setIsComposing(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Message
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="history">Message History</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="drafts">Drafts & Scheduled</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Sent</CardTitle>
                <Send className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1,284</div>
                <p className="text-xs text-muted-foreground">+12% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Read Rate</CardTitle>
                <Mail className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">68.5%</div>
                <p className="text-xs text-muted-foreground">+2.1% from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Templates</CardTitle>
                <FileText className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">24</div>
                <p className="text-xs text-muted-foreground">Across 8 categories</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">Pending delivery</p>
              </CardContent>
            </Card>
          </div>
          
          <Card>
            <CardHeader>
              <CardTitle>Recent Communications</CardTitle>
              <CardDescription>Latest messages sent or scheduled across the platform.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockMessages.map(msg => (
                  <div key={msg.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                        {msg.type === 'notice' ? <Megaphone className="h-5 w-5 text-primary" /> : <MessageSquare className="h-5 w-5 text-primary" />}
                      </div>
                      <div>
                        <p className="text-sm font-medium leading-none">{msg.title}</p>
                        <p className="text-sm text-muted-foreground mt-1">Target: {msg.audience} • {new Date(msg.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div>
                      <Badge variant={msg.status === 'sent' ? 'default' : msg.status === 'scheduled' ? 'secondary' : 'outline'}>
                        {msg.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Communication History</CardTitle>
              <CardDescription>View all previously sent communications.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4 mb-4">
                <div className="relative flex-1">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input type="search" placeholder="Search messages..." className="pl-8" />
                </div>
                <Button variant="outline">Filter</Button>
              </div>
              <div className="rounded-md border text-center p-8 text-muted-foreground">
                History list will appear here
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates">
          <MessageTemplates />
        </TabsContent>

        <TabsContent value="drafts">
           <Card>
            <CardHeader>
              <CardTitle>Drafts & Scheduled Messages</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border text-center p-8 text-muted-foreground">
                No drafts or scheduled messages at this time.
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
