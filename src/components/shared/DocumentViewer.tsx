import { FileText, Download, Eye, File, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface DocumentInfo {
  id: string;
  name: string;
  type: string;
  size: string;
  uploadDate: string;
  category: "license" | "report" | "permit" | "other";
}

export const DocumentViewer = ({ documents }: { documents: DocumentInfo[] }) => {
  if (!documents || documents.length === 0) {
    return (
      <div className="text-center py-12 text-slate-500">
        <FileText className="h-12 w-12 mx-auto mb-4 opacity-20" />
        <p>No documents have been uploaded for this project.</p>
      </div>
    );
  }

  const getIcon = (type: string) => {
    if (type.includes("image")) return <ImageIcon className="h-8 w-8 text-blue-500" />;
    if (type.includes("pdf")) return <FileText className="h-8 w-8 text-red-500" />;
    return <File className="h-8 w-8 text-slate-500" />;
  };

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "license": return <Badge variant="outline" className="text-blue-600 border-blue-200">License/Certificate</Badge>;
      case "report": return <Badge variant="outline" className="text-purple-600 border-purple-200">Report</Badge>;
      case "permit": return <Badge variant="outline" className="text-emerald-600 border-emerald-200">Permit</Badge>;
      default: return <Badge variant="outline" className="text-slate-600 border-slate-200">Document</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-4">Project Documents</h3>
      <div className="grid gap-4 md:grid-cols-2">
        {documents.map((doc) => (
          <Card key={doc.id} className="overflow-hidden hover:border-slate-300 transition-colors">
            <CardContent className="p-0">
              <div className="flex items-center p-4">
                <div className="mr-4 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                  {getIcon(doc.type)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100 truncate">{doc.name}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-slate-500">{doc.size}</span>
                    <span className="text-xs text-slate-300">•</span>
                    <span className="text-xs text-slate-500">{new Date(doc.uploadDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <div className="ml-4 flex flex-col gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="Preview">
                    <Eye className="h-4 w-4 text-slate-500" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8" title="Download">
                    <Download className="h-4 w-4 text-slate-500" />
                  </Button>
                </div>
              </div>
              <div className="px-4 py-2 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                {getCategoryBadge(doc.category)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
