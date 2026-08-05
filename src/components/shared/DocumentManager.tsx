import { useState } from "react";
import { format } from "date-fns";
import { Document as DocumentType } from "../../types/document";
import { File, FileText, Image as ImageIcon, Download, Trash2, FileArchive, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DocumentManagerProps {
  documents: DocumentType[];
  onUpload?: (file: File) => void;
  onDelete?: (documentId: string) => void;
  readOnly?: boolean;
}

export const DocumentManager = ({ documents, onUpload, onDelete, readOnly = false }: DocumentManagerProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const getFileIcon = (mimeType: string) => {
    if (mimeType.startsWith('image/')) return <ImageIcon className="h-8 w-8 text-blue-500" />;
    if (mimeType === 'application/pdf') return <FileText className="h-8 w-8 text-red-500" />;
    if (mimeType.includes('zip') || mimeType.includes('tar')) return <FileArchive className="h-8 w-8 text-amber-500" />;
    return <File className="h-8 w-8 text-slate-500" />;
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (readOnly || !onUpload) return;
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      onUpload(file);
    }
  };

  return (
    <div className="space-y-4">
      {!readOnly && onUpload && (
        <div 
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            isDragging ? 'border-primary bg-primary/5' : 'border-slate-200 hover:bg-slate-50'
          }`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
        >
          <UploadCloud className="h-10 w-10 mx-auto text-slate-400 mb-3" />
          <h3 className="text-sm font-medium text-slate-900">Drag & drop files here</h3>
          <p className="text-xs text-slate-500 mt-1 mb-4">Support for PDF, DOCX, XLSX, and standard image formats.</p>
          <Button variant="outline" size="sm" onClick={() => {
             const input = document.createElement('input');
             input.type = 'file';
             input.onchange = (e: any) => {
               if (e.target.files?.[0]) onUpload(e.target.files[0]);
             };
             input.click();
          }}>
            Browse Files
          </Button>
        </div>
      )}

      {documents.length === 0 ? (
        <div className="text-center py-8 text-slate-500">
          <p>No documents uploaded yet.</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg border border-slate-200 divide-y divide-slate-100">
          {documents.map((doc) => {
            const activeVersion = doc.versions?.find(v => v.id === doc.currentVersionId) || doc.versions?.[doc.versions.length - 1];
            const fileUrl = activeVersion?.fileUrl || "";
            const mimeType = activeVersion?.mimeType || "";
            const fileSize = activeVersion?.fileSize || 0;
            const fileName = doc.title;
            const formattedDate = (() => {
              if (!doc.createdAt) return "";
              try {
                const date = typeof doc.createdAt.toDate === "function" ? doc.createdAt.toDate() : new Date(doc.createdAt);
                return format(date, "MMM d, yyyy");
              } catch (e) {
                return "";
              }
            })();

            return (
              <div key={doc.id} className="flex items-center justify-between p-4 hover:bg-slate-50 transition-colors">
                <div className="flex items-center space-x-4">
                  {getFileIcon(mimeType)}
                  <div>
                    <a href={fileUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-900 hover:underline hover:text-primary">
                      {fileName}
                    </a>
                    <p className="text-xs text-slate-500 flex items-center gap-2">
                      {formatFileSize(fileSize)}{formattedDate ? ` • ${formattedDate}` : ""}
                      {doc.category && (
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-slate-600 ml-2">
                          {doc.category}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="ghost" size="icon" asChild>
                    <a href={fileUrl} download>
                      <Download className="h-4 w-4 text-slate-500" />
                    </a>
                  </Button>
                  {!readOnly && onDelete && (
                    <Button variant="ghost" size="icon" onClick={() => onDelete(doc.id!)}>
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
