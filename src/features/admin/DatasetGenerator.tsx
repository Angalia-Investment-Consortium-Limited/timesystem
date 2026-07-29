import { useState } from "react";
import { Wand2, Database, AlertTriangle, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { collection, getDocs, deleteDoc, doc } from "firebase/firestore";
import { db } from "../../lib/firebase";

import { getMasterDataRepo } from "../../services/repositories/masterDataRepository";
import { investorRepo } from "../../services/repositories/investorRepository";
import { projectRepo } from "../../services/repositories/projectRepository";

// Sample data for generation
const sampleRegions = ["Dar es Salaam", "Mwanza", "Arusha", "Dodoma", "Mbeya", "Morogoro", "Tanga", "Kigoma", "Tabora", "Iringa"];
const sampleSectors = ["Agriculture", "Manufacturing", "Tourism", "Mining", "Energy", "Infrastructure", "Technology", "Healthcare"];
const sampleStatuses = ["active", "pending", "completed", "suspended"];

export const DatasetGenerator = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, msg]);
  };

  const generateData = async () => {
    if (!confirm("WARNING: This will add hundreds of records to your database. Are you sure?")) return;
    
    setIsGenerating(true);
    setProgress(0);
    setLogs([]);
    setIsComplete(false);

    try {
      addLog("Starting sample dataset generation...");
      
      // 1. Generate Master Data
      const regionRepo = getMasterDataRepo("regions");
      const sectorRepo = getMasterDataRepo("sectors");
      const statusRepo = getMasterDataRepo("statuses");

      addLog("Generating master data (Regions, Sectors, Statuses)...");
      const regionIds: string[] = [];
      for (const name of sampleRegions) {
        const id = await regionRepo.create({ name, code: name.substring(0, 3).toUpperCase(), status: "active" });
        regionIds.push(id);
      }
      setProgress(10);

      const sectorIds: string[] = [];
      for (const name of sampleSectors) {
        const id = await sectorRepo.create({ name, code: name.substring(0, 3).toUpperCase(), status: "active" });
        sectorIds.push(id);
      }
      setProgress(20);

      const statusIds: string[] = [];
      for (const name of sampleStatuses) {
        const id = await statusRepo.create({ name, code: name.toUpperCase(), status: "active" });
        statusIds.push(id);
      }
      setProgress(30);

      // 2. Generate Investors (approx 100)
      addLog("Generating 100 Investors...");
      const investorIds: string[] = [];
      for (let i = 1; i <= 100; i++) {
        const regionId = regionIds[Math.floor(Math.random() * regionIds.length)];
        const sectorId = sectorIds[Math.floor(Math.random() * sectorIds.length)];
        
        const id = await investorRepo.create({
          investorName: `Investor Group ${i}`,
          companyName: `Company ${i} Ltd.`,
          countryId: "country_tz",
          countryName: "Tanzania",
          regionId,
          sectorId,
          investmentValue: Math.floor(Math.random() * 50000000) + 1000000,
          status: Math.random() > 0.8 ? "pending" : "active",
          investorSince: new Date(Date.now() - Math.floor(Math.random() * 100000000000)).toISOString()
        });
        investorIds.push(id);
        
        if (i % 20 === 0) setProgress(30 + (i / 100) * 30);
      }

      // 3. Generate Projects (approx 300)
      addLog("Generating 300 Projects...");
      for (let i = 1; i <= 300; i++) {
        const investorId = investorIds[Math.floor(Math.random() * investorIds.length)];
        const regionId = regionIds[Math.floor(Math.random() * regionIds.length)];
        const sectorId = sectorIds[Math.floor(Math.random() * sectorIds.length)];
        const currentStatusId = statusIds[Math.floor(Math.random() * statusIds.length)];
        
        await projectRepo.create({
          projectName: `Project Alpha ${i}`,
          projectCode: `PRJ-2024-${String(i).padStart(4, '0')}`,
          investorId,
          regionId,
          sectorId,
          currentStatusId,
          investmentCommitment: Math.floor(Math.random() * 20000000) + 500000,
          completionPercentage: Math.floor(Math.random() * 100),
          status: "active",
        });
        
        if (i % 60 === 0) setProgress(60 + (i / 300) * 40);
      }

      addLog("Generation complete!");
      setProgress(100);
      setIsComplete(true);
    } catch (error: any) {
      addLog(`ERROR: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const cleanData = async () => {
    if (!confirm("WARNING: This will permanently DELETE ALL investors, projects, and master data from your database! Are you absolutely sure?")) return;
    
    setIsGenerating(true);
    setProgress(0);
    setLogs([]);
    setIsComplete(false);

    try {
      addLog("Starting database cleanup...");
      const collectionsToClean = [
        "investors", 
        "projects", 
        "masterData_regions", 
        "masterData_sectors", 
        "masterData_statuses",
        "masterData_types"
      ];

      for (let i = 0; i < collectionsToClean.length; i++) {
        const colName = collectionsToClean[i];
        addLog(`Fetching documents from ${colName}...`);
        const snapshot = await getDocs(collection(db, colName));
        
        if (snapshot.empty) {
          addLog(`No documents found in ${colName}.`);
        } else {
          addLog(`Deleting ${snapshot.size} documents from ${colName}...`);
          let deleted = 0;
          for (const document of snapshot.docs) {
            await deleteDoc(doc(db, colName, document.id));
            deleted++;
            if (deleted % 50 === 0) {
               addLog(`Deleted ${deleted}/${snapshot.size} from ${colName}...`);
            }
          }
          addLog(`Successfully cleared ${colName}.`);
        }
        setProgress(((i + 1) / collectionsToClean.length) * 100);
      }

      addLog("Database cleanup complete!");
      setProgress(100);
      setIsComplete(true);
    } catch (error: any) {
      addLog(`ERROR: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dataset Generator</h1>
        <p className="text-slate-500 mt-2">Developer tool to populate Firestore with sample data.</p>
      </div>

      <Card className="border-amber-200">
        <CardHeader className="bg-amber-50 rounded-t-xl">
          <CardTitle className="flex items-center text-amber-900">
            <AlertTriangle className="h-5 w-5 mr-2" />
            Warning
          </CardTitle>
          <CardDescription className="text-amber-700">
            This tool will generate ~100 Investors, ~300 Projects, and required Master Data directly into your connected Firestore database. Do not run this in a production environment.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {!isGenerating && !isComplete && (
            <div className="flex justify-center py-4">
              <Button size="lg" onClick={generateData} className="gap-2">
                <Wand2 className="h-5 w-5" />
                Generate Sample Data
              </Button>
              <Button size="lg" variant="destructive" onClick={cleanData} className="gap-2 ml-4">
                <Database className="h-5 w-5" />
                Clean Database
              </Button>
            </div>
          )}

          {(isGenerating || isComplete) && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-medium">
                <span>{isComplete ? "Generation Complete" : "Generating Data..."}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
              
              <div className="bg-slate-900 rounded-lg p-4 font-mono text-xs text-slate-300 h-64 overflow-y-auto">
                {logs.map((log, i) => (
                  <div key={i} className="mb-1">{log}</div>
                ))}
              </div>
            </div>
          )}

          {isComplete && (
            <>
              <div className="flex items-center gap-3 p-4 bg-green-50 text-green-900 rounded-lg border border-green-200">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
                <p className="font-medium">Action completed successfully.</p>
              </div>
              <div className="flex justify-center pt-2">
                  <Button variant="outline" onClick={() => {
                    setIsComplete(false);
                    setProgress(0);
                    setLogs([]);
                  }}>Run Another Action</Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
