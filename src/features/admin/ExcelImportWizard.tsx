import { useState, useRef } from "react";
import * as XLSX from "xlsx";
import { UploadCloud, CheckCircle2, AlertCircle, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { getMasterDataRepo, MasterDataCollection } from "../../services/repositories/masterDataRepository";
import { investorRepo } from "../../services/repositories/investorRepository";
import { projectRepo } from "../../services/repositories/projectRepository";

type ImportTarget = MasterDataCollection | "investors" | "projects";

export const ExcelImportWizard = () => {
  const [step, setStep] = useState(1);
  const [target, setTarget] = useState<ImportTarget>("regions");
  const [file, setFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<any[]>([]);
  const [isImporting, setIsImporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [importResult, setImportResult] = useState<{ success: number; errors: string[] } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;
    
    setFile(selectedFile);
    
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws);
        setParsedData(data);
        setStep(2);
      } catch (error) {
        alert("Error parsing file. Please ensure it's a valid Excel or CSV file.");
      }
    };
    reader.readAsBinaryString(selectedFile);
  };

  const downloadTemplate = async (withData: boolean) => {
    let headers: string[] = [];
    let data: any[] = [];
    
    if (target === "investors") {
      headers = ["investorName", "companyName", "countryId", "sectorId", "regionId", "investmentValue"];
      if (withData) {
        const docs = await investorRepo.getAll();
        data = docs.slice(0, 3).map(d => ({
          investorName: d.investorName,
          companyName: d.companyName,
          countryId: d.countryId,
          sectorId: d.sectorId,
          regionId: d.regionId,
          investmentValue: d.investmentValue
        }));
        if (data.length === 0) {
          data = [{ investorName: "John Doe", companyName: "Acme Corp", countryId: "default", sectorId: "default", regionId: "default", investmentValue: 1000000 }];
        }
      }
    } else if (target === "projects") {
      headers = ["projectName", "projectCode", "investorId", "sectorId", "regionId", "investmentCommitment", "completionPercentage"];
      if (withData) {
        const docs = await projectRepo.getAll();
        data = docs.slice(0, 3).map(d => ({
          projectName: d.projectName,
          projectCode: d.projectCode,
          investorId: d.investorId,
          sectorId: d.sectorId,
          regionId: d.regionId,
          investmentCommitment: d.investmentCommitment,
          completionPercentage: d.completionPercentage
        }));
        if (data.length === 0) {
          data = [{ projectName: "Solar Farm", projectCode: "PRJ-001", investorId: "default", sectorId: "default", regionId: "default", investmentCommitment: 500000, completionPercentage: 10 }];
        }
      }
    } else {
      headers = ["name", "code", "description"];
      if (withData) {
        const repo = getMasterDataRepo(target as MasterDataCollection);
        const docs = await repo.getAll();
        data = docs.slice(0, 3).map(d => ({
          name: d.name,
          code: d.code,
          description: d.description
        }));
        if (data.length === 0) {
           data = [{ name: "Example Name", code: "EX_01", description: "Example Description" }];
        }
      }
    }
    
    const wsData = [headers, ...data.map(row => headers.map(h => row[h] || ""))];
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Template");
    XLSX.writeFile(wb, `${target}_template.xlsx`);
  };

  const handleImport = async () => {
    setIsImporting(true);
    setImportProgress(0);
    const errors: string[] = [];
    let successCount = 0;

    const total = parsedData.length;
    
    // In a real app, we'd use a Firestore Batch for this, but for simplicity
    // and since the repo layer is set up for single creates right now:
    for (let i = 0; i < total; i++) {
      const row = parsedData[i];
      try {
        if (target === "investors") {
          await investorRepo.create({
            investorName: row.investorName || row.Name || "Unknown",
            companyName: row.companyName || row.Company || "Unknown",
            countryId: row.countryId || "default",
            sectorId: row.sectorId || "default",
            regionId: row.regionId || "default",
            status: "active",
            investmentValue: parseFloat(row.investmentValue) || 0,
            ...row
          });
        } else if (target === "projects") {
          await projectRepo.create({
            projectName: row.projectName || row.Project || "Unknown",
            projectCode: row.projectCode || row.Code || `PRJ-${Date.now()}`,
            investorId: row.investorId || "default",
            sectorId: row.sectorId || "default",
            regionId: row.regionId || "default",
            status: "active",
            investmentCommitment: parseFloat(row.investmentCommitment) || 0,
            completionPercentage: parseFloat(row.completionPercentage) || 0,
            ...row
          });
        } else {
          // Master Data
          const repo = getMasterDataRepo(target as MasterDataCollection);
          await repo.create({
            name: row.name || row.Name,
            code: row.code || row.Code || row.name?.substring(0, 3).toUpperCase(),
            description: row.description || row.Description || "",
            status: "active"
          });
        }
        successCount++;
      } catch (err: any) {
        errors.push(`Row ${i + 2}: ${err.message}`);
      }
      
      setImportProgress(Math.round(((i + 1) / total) * 100));
    }

    setImportResult({ success: successCount, errors });
    setIsImporting(false);
    setStep(3);
  };

  const reset = () => {
    setStep(1);
    setFile(null);
    setParsedData([]);
    setImportResult(null);
    setImportProgress(0);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Data Import Wizard</h1>
        <p className="text-slate-500 mt-2">Upload Excel or CSV files to bulk import records into the TIME System.</p>
      </div>

      {step === 1 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 1: Select Target & Upload</CardTitle>
            <CardDescription>Choose where the data should go and select your file.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-2 gap-2">
                <label className="text-sm font-medium block">Import Target Collection</label>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => downloadTemplate(false)}>
                    <Download className="w-4 h-4 mr-1" /> Empty Template
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => downloadTemplate(true)}>
                    <Download className="w-4 h-4 mr-1" /> Example Data
                  </Button>
                </div>
              </div>
              <select 
                value={target} 
                onChange={(e) => setTarget(e.target.value as ImportTarget)}
                className="flex h-10 w-full max-w-sm rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <optgroup label="Core Data">
                  <option value="investors">Investors</option>
                  <option value="projects">Projects</option>
                </optgroup>
                <optgroup label="Master Data">
                  <option value="regions">Regions</option>
                  <option value="sectors">Sectors</option>
                  <option value="countries">Countries</option>
                </optgroup>
              </select>
            </div>
            
            <div 
              className="border-2 border-dashed border-slate-200 rounded-xl p-12 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 transition-colors"
              onClick={() => fileInputRef.current?.click()}
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept=".xlsx, .xls, .csv" 
                className="hidden" 
              />
              <UploadCloud className="h-10 w-10 text-slate-400 mb-4" />
              <h3 className="text-lg font-medium text-slate-900">Click to upload file</h3>
              <p className="text-sm text-slate-500 mt-1">Supports .xlsx, .xls, and .csv (Max 5MB)</p>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <Card>
          <CardHeader>
            <CardTitle>Step 2: Preview & Map Data</CardTitle>
            <CardDescription>Review the first few rows to ensure data maps correctly.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-slate-900">{file?.name}</p>
                <p className="text-sm text-slate-500">{parsedData.length} rows found</p>
              </div>
              <Button variant="outline" onClick={reset}>Change File</Button>
            </div>
            
            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
                  <tr>
                    {parsedData[0] && Object.keys(parsedData[0]).map((key) => (
                      <th key={key} className="px-4 py-3 font-medium">{key}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {parsedData.slice(0, 5).map((row, i) => (
                    <tr key={i} className="border-b border-slate-100 last:border-0">
                      {Object.values(row).map((val: any, j) => (
                        <td key={j} className="px-4 py-3">{String(val)}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {isImporting ? (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Importing data...</span>
                  <span>{importProgress}%</span>
                </div>
                <Progress value={importProgress} />
              </div>
            ) : (
              <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
                <Button variant="outline" onClick={reset}>Cancel</Button>
                <Button onClick={handleImport} className="gap-2">
                  Start Import <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {step === 3 && importResult && (
        <Card>
          <CardHeader>
            <CardTitle>Step 3: Import Complete</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-green-50 border border-green-200">
              <CheckCircle2 className="h-8 w-8 text-green-600" />
              <div>
                <h3 className="font-semibold text-green-900">Successfully Imported</h3>
                <p className="text-green-700">{importResult.success} records were added to the {target} collection.</p>
              </div>
            </div>

            {importResult.errors.length > 0 && (
              <div className="flex items-start gap-4 p-4 rounded-lg bg-red-50 border border-red-200">
                <AlertCircle className="h-6 w-6 text-red-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-red-900 mb-2">Errors Encountered</h3>
                  <ul className="text-sm text-red-700 space-y-1 max-h-40 overflow-y-auto pl-4 list-disc">
                    {importResult.errors.map((err, i) => (
                      <li key={i}>{err}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <div className="flex justify-end pt-4">
              <Button onClick={reset}>Import Another File</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
