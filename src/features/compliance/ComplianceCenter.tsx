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
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldAlert, 
  ShieldCheck, 
  AlertTriangle, 
  Search,
  Filter,
  Eye,
  FileWarning
} from "lucide-react";

// Mock Data
const mockComplianceRecords = [
  { id: "1", investor: "Global Tech Inc.", score: 92, certStatus: "active", renewals: 0, violations: 0 },
  { id: "2", investor: "EcoResort Ltd", score: 65, certStatus: "expired", renewals: 2, violations: 1 },
  { id: "3", investor: "AgriCorp", score: 85, certStatus: "active", renewals: 1, violations: 0 },
  { id: "4", investor: "Oceanic Ventures", score: 45, certStatus: "suspended", renewals: 3, violations: 4 },
];

export function ComplianceCenter() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Compliance Center</h2>
          <p className="text-muted-foreground">Monitor and manage investor compliance across the enterprise.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Export Report</Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Score</CardTitle>
            <ShieldCheck className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84%</div>
            <p className="text-xs text-muted-foreground">Across 1,204 investors</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Violations</CardTitle>
            <ShieldAlert className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">12</div>
            <p className="text-xs text-muted-foreground">Requires immediate action</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Renewals</CardTitle>
            <AlertTriangle className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45</div>
            <p className="text-xs text-muted-foreground">Next 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Expired Certificates</CardTitle>
            <FileWarning className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Currently suspended</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Investor Compliance Registry</CardTitle>
          <CardDescription>Detailed view of compliance status per investor.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-4">
            <div className="relative w-full max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search investors..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button variant="outline">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Investor</TableHead>
                  <TableHead>Compliance Score</TableHead>
                  <TableHead>Certificate Status</TableHead>
                  <TableHead>Pending Renewals</TableHead>
                  <TableHead>Active Violations</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockComplianceRecords.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.investor}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-full bg-secondary h-2 rounded-full overflow-hidden max-w-[100px]">
                          <div 
                            className={`h-full ${record.score >= 80 ? 'bg-green-500' : record.score >= 60 ? 'bg-amber-500' : 'bg-destructive'}`} 
                            style={{ width: `${record.score}%` }}
                          />
                        </div>
                        <span className="text-sm">{record.score}%</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={
                        record.certStatus === 'active' ? 'default' : 
                        record.certStatus === 'expired' ? 'destructive' : 'outline'
                      }>
                        {record.certStatus}
                      </Badge>
                    </TableCell>
                    <TableCell>{record.renewals > 0 ? <Badge variant="secondary">{record.renewals}</Badge> : 'None'}</TableCell>
                    <TableCell>{record.violations > 0 ? <Badge variant="destructive">{record.violations}</Badge> : 'None'}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="mr-2 h-4 w-4" /> View Details
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
