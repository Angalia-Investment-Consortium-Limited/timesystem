import { useState, useEffect } from "react";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../lib/firebase";
import { Database, Search, Trash2, Eye, Edit, Plus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const COLLECTIONS = [
  "users",
  "investors",
  "projects",
  "monitoringPlans",
  "monitoringRecords",
  "milestones",
  "riskRegister",
  "siteVisits",
  "projectHealth",
  "kpis",
  "executiveAlerts",
  "monitoringReports",
  "dashboardLayouts",
  "savedViews",
  "notifications",
  "settings",
  "permissions",
  "featureFlags",
  "auditLogs",
  "documents",
  "masterData_regions",
  "masterData_sectors"
];

export const DatabaseExplorer = () => {
  const [activeCollection, setActiveCollection] = useState(COLLECTIONS[1]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchDocuments = async (colName: string) => {
    setLoading(true);
    try {
      const querySnapshot = await getDocs(collection(db, colName));
      const docs = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setDocuments(docs);
    } catch (error) {
      console.error("Error fetching documents:", error);
      alert("Failed to fetch documents. Check your Firestore rules or connection.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchDocuments(activeCollection);
  }, [activeCollection]);

  const handleDelete = async (id: string) => {
    if (!confirm(`Are you sure you want to delete document ${id}?`)) return;
    try {
      await deleteDoc(doc(db, activeCollection, id));
      setDocuments(prev => prev.filter(d => d.id !== id));
    } catch (error) {
      console.error("Error deleting document:", error);
      alert("Failed to delete document.");
    }
  };

  const filteredDocs = documents.filter(doc => 
    JSON.stringify(doc).toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Database Explorer</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">View and manage raw Firestore collections.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 w-full md:w-64 shrink-0 h-fit">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center text-sm">
              <Database className="w-4 h-4 mr-2 text-cyan-600 dark:text-cyan-400" />
              Collections
            </CardTitle>
          </CardHeader>
          <CardContent className="p-2">
            <div className="space-y-1">
              {COLLECTIONS.map(col => (
                <button
                  key={col}
                  onClick={() => setActiveCollection(col)}
                  className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                    activeCollection === col 
                      ? "bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400 border border-cyan-900" 
                      : "text-slate-400 dark:text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-800 hover:text-slate-200"
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="flex-1 space-y-4 overflow-hidden">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <Input 
                type="text"
                placeholder={`Search in ${activeCollection}...`}
                className="pl-9 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-200 w-full"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline" className="border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 shrink-0" onClick={() => fetchDocuments(activeCollection)}>
              Refresh
            </Button>
            <Button className="bg-cyan-600 hover:bg-cyan-500 text-white shrink-0">
              <Plus className="w-4 h-4 mr-2" />
              Add Document
            </Button>
          </div>

          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-slate-800 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold border-b border-slate-200 dark:border-slate-800">
                  <tr>
                    <th className="px-4 py-3">Document ID</th>
                    <th className="px-4 py-3">Data Preview</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr>
                      <td colSpan={3} className="px-4 py-8 text-center text-slate-400 dark:text-slate-500">
                        Loading documents...
                      </td>
                    </tr>
                  ) : filteredDocs.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-4 py-8 text-center text-slate-400 dark:text-slate-500">
                        No documents found in this collection.
                      </td>
                    </tr>
                  ) : (
                    filteredDocs.map((doc, idx) => (
                      <tr key={doc.id} className={`border-b border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:bg-slate-800/50 ${idx % 2 === 0 ? 'bg-white dark:bg-slate-900/50' : ''}`}>
                        <td className="px-4 py-3 font-mono text-cyan-700 dark:text-cyan-300">{doc.id}</td>
                        <td className="px-4 py-3">
                          <div className="max-w-md truncate font-mono text-xs text-slate-400 dark:text-slate-500 dark:text-slate-400">
                            {JSON.stringify(doc).substring(0, 100)}...
                          </div>
                        </td>
                        <td className="px-4 py-3 text-right space-x-2">
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-blue-400 hover:text-blue-300 hover:bg-blue-900/20" onClick={() => alert(JSON.stringify(doc, null, 2))} title="View">
                            <Eye className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-amber-400 hover:text-amber-300 hover:bg-amber-900/20" title="Edit">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 text-xs px-2 text-cyan-600 dark:text-cyan-400 hover:text-cyan-300 hover:bg-cyan-900/20" title="Clone">
                            Clone
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 text-xs px-2 text-purple-600 dark:text-purple-400 hover:text-purple-300 hover:bg-purple-900/20" title="Seed Data">
                            Seed
                          </Button>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-red-400 hover:text-red-300 hover:bg-red-900/20" onClick={() => handleDelete(doc.id)}>
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
