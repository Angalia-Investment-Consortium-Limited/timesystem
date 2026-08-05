import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageSquare, Send } from "lucide-react";

export function WorkspaceCollaboration() {
  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageSquare className="mr-2 h-5 w-5" />
          Project Discussions
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="flex-1 space-y-4 mb-4 overflow-y-auto min-h-[300px]">
          <div className="flex gap-4">
            <Avatar>
              <AvatarFallback>AO</AvatarFallback>
            </Avatar>
            <div className="bg-muted p-3 rounded-lg flex-1 text-sm">
              <div className="font-semibold mb-1">Admin Officer <span className="text-muted-foreground text-xs font-normal">2 hours ago</span></div>
              Has the investor submitted the updated environmental plan?
            </div>
          </div>
          
          <div className="flex gap-4">
            <Avatar>
              <AvatarFallback>MO</AvatarFallback>
            </Avatar>
            <div className="bg-primary/10 p-3 rounded-lg flex-1 text-sm border border-primary/20">
              <div className="font-semibold text-primary mb-1">Monitoring Officer <span className="text-muted-foreground text-xs font-normal">1 hour ago</span></div>
              Yes, I reviewed it this morning. It looks complete. I've uploaded it to the Documents tab.
            </div>
          </div>
        </div>
        
        <div className="flex gap-2 mt-auto">
          <Textarea 
            placeholder="Type a message or mention someone with @..." 
            className="min-h-[80px] resize-none"
          />
          <Button className="h-auto">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
