import { useState } from "react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Users, Paperclip, CalendarIcon, Send } from "lucide-react";
import { toast } from "sonner";

interface MessageBuilderProps {
  onComplete: () => void;
}

export function MessageBuilder({ onComplete }: MessageBuilderProps) {
  const [targetType, setTargetType] = useState("all");
  
  const handleSend = () => {
    toast.success("Message sent successfully!");
    onComplete();
  };

  return (
    <div className="grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Message Content</CardTitle>
            <CardDescription>Compose your message using the rich text editor.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="subject">Subject / Title</Label>
              <Input id="subject" placeholder="Enter message subject" />
            </div>
            
            <div className="space-y-2">
              <Label>Message Body</Label>
              {/* Using a basic textarea as placeholder for Rich Text Editor per user advice */}
              <div className="rounded-md border border-input bg-transparent">
                <div className="border-b border-input p-2 flex gap-2 bg-muted/50">
                  <Button variant="ghost" size="sm" className="h-8 px-2 font-bold">B</Button>
                  <Button variant="ghost" size="sm" className="h-8 px-2 italic">I</Button>
                  <Button variant="ghost" size="sm" className="h-8 px-2 underline">U</Button>
                  <div className="w-px h-6 bg-border mx-1 my-auto"></div>
                  <Button variant="ghost" size="sm" className="h-8 px-2"><Paperclip className="h-4 w-4" /></Button>
                </div>
                <Textarea 
                  className="min-h-[300px] border-0 focus-visible:ring-0 rounded-none rounded-b-md resize-y" 
                  placeholder="Type your message here... You can use markdown for formatting."
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t">
              <Button variant="outline" size="sm">
                <Paperclip className="mr-2 h-4 w-4" />
                Attach File
              </Button>
              <span className="text-xs text-muted-foreground">Max 25MB per file</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Target Audience</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Communication Type</Label>
              <Select defaultValue="notice">
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="notice">Notice</SelectItem>
                  <SelectItem value="announcement">Announcement</SelectItem>
                  <SelectItem value="circular">Circular</SelectItem>
                  <SelectItem value="policy_update">Policy Update</SelectItem>
                  <SelectItem value="newsletter">Newsletter</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Target Group</Label>
              <Select value={targetType} onValueChange={setTargetType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select target" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Investors</SelectItem>
                  <SelectItem value="sector">By Sector</SelectItem>
                  <SelectItem value="region">By Region</SelectItem>
                  <SelectItem value="status">By Project Status</SelectItem>
                  <SelectItem value="custom">Custom Selection</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {targetType === "sector" && (
              <div className="space-y-2">
                <Label>Sector</Label>
                <Select>
                  <SelectTrigger><SelectValue placeholder="Select sector" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="manufacturing">Manufacturing</SelectItem>
                    <SelectItem value="tourism">Tourism</SelectItem>
                    <SelectItem value="agriculture">Agriculture</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            
            <div className="pt-4 border-t">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground flex items-center"><Users className="mr-2 h-4 w-4"/> Estimated Reach:</span>
                <span className="font-bold">{targetType === 'all' ? '1,204' : '342'} Investors</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Delivery</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Schedule</Label>
              <Select defaultValue="now">
                <SelectTrigger>
                  <SelectValue placeholder="Select schedule" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="now">Send Immediately</SelectItem>
                  <SelectItem value="schedule">Schedule for later</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2">
            <Button className="w-full" onClick={handleSend}>
              <Send className="mr-2 h-4 w-4" />
              Send Message
            </Button>
            <Button variant="outline" className="w-full" onClick={onComplete}>
              Save as Draft
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
