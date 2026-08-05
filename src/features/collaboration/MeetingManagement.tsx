import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Plus, Users, Video } from "lucide-react";

export function MeetingManagement() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Meetings</h2>
          <p className="text-muted-foreground">Schedule and manage meetings with investors and teams.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Schedule Meeting
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Upcoming Meetings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-start gap-4 p-4 border rounded-lg">
                <div className="bg-primary/10 p-3 rounded-lg text-center min-w-[60px]">
                  <div className="text-sm font-semibold text-primary">AUG</div>
                  <div className="text-2xl font-bold text-primary">12</div>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold">Quarterly Review: EcoResort</h4>
                  <p className="text-sm text-muted-foreground mt-1">10:00 AM - 11:30 AM</p>
                  <div className="flex gap-4 mt-2 text-sm text-muted-foreground">
                    <span className="flex items-center"><Users className="mr-1 h-4 w-4" /> 4 Attendees</span>
                    <span className="flex items-center"><Video className="mr-1 h-4 w-4" /> Virtual</span>
                  </div>
                </div>
                <Button variant="outline" size="sm">Join</Button>
             </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Calendar</CardTitle>
            <CardDescription>Select a date to view meetings</CardDescription>
          </CardHeader>
          <CardContent className="flex justify-center">
            <div className="p-4 border rounded-lg bg-muted/20 w-full text-center">
               Calendar Component Placeholder
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
