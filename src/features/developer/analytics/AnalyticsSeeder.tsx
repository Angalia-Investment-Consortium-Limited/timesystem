import React, { useState } from 'react';
import { Button } from "../../../components/ui/button";
import { projectRepo } from "../../../services/repositories/projectRepository";
import { monitoringRecordRepository } from "../../../services/repositories/monitoringRepository";
import { Project, MonitoringRecord } from "../../../types";

const generateId = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

const TANZANIA_REGIONS = [
  "Arusha", "Dar es-Salaam", "Dodoma", "Geita", "Iringa", "Kagera", "Katavi", 
  "Kigoma", "Kilimanjaro", "Lindi", "Manyara", "Mara", "Mbeya", "Morogoro", 
  "Mtwara", "Mwanza", "Njombe", "Pwani", "Rukwa", "Ruvuma", "Shinyanga", 
  "Simiyu", "Singida", "Songwe", "Tabora", "Tanga"
];

const SECTORS = [
  "Agriculture", "Manufacturing", "Tourism", "Mining", "Energy", "Infrastructure", "Technology"
];

export const AnalyticsSeeder = () => {
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');

  const generateData = async () => {
    setLoading(true);
    setProgress('Generating 50 random projects...');
    try {
      const generatedProjectIds: string[] = [];

      for (let i = 0; i < 50; i++) {
        const regionName = TANZANIA_REGIONS[Math.floor(Math.random() * TANZANIA_REGIONS.length)];
        const sectorName = SECTORS[Math.floor(Math.random() * SECTORS.length)];
        // Create mock project where regionId and sectorId are directly strings representing the names, 
        // to simplify mapping in AnalyticsEngine.
        const project: any = {
          projectName: `Project ${sectorName} in ${regionName}`,
          projectCode: `PRJ-${generateId().substring(0, 6).toUpperCase()}`,
          sectorId: sectorName, 
          sectorName: sectorName,
          regionId: regionName,
          regionName: regionName,
          districtId: "District 1",
          districtName: "District 1",
          investorId: "test-investor",
          assignedOfficerId: "test-officer",
          investmentCommitment: Math.floor(Math.random() * 50000000) + 1000000,
          currentStatusId: "active",
          completionPercentage: Math.floor(Math.random() * 100),
          status: "active"
        };

        const projectId = await projectRepo.create(project);
        generatedProjectIds.push(projectId);
      }

      setProgress('Generating monitoring records...');
      let recordsCount = 0;
      for (const projectId of generatedProjectIds) {
        // Generate 1-5 records per project
        const numRecords = Math.floor(Math.random() * 5) + 1;
        let cumulativeCapital = 0;
        let cumulativeJobs = 0;
        
        for (let r = 0; r < numRecords; r++) {
          const date = new Date();
          date.setMonth(date.getMonth() - (numRecords - r));
          
          cumulativeCapital += Math.floor(Math.random() * 5000000);
          cumulativeJobs += Math.floor(Math.random() * 50);

          const record: any = {
            projectId,
            monitoringDate: date.toISOString(),
            reportingPeriod: `Q${Math.floor(date.getMonth() / 3) + 1} ${date.getFullYear()}`,
            officerId: "test-officer",
            capitalInvested: cumulativeCapital,
            jobsCreated: cumulativeJobs,
            progressPercentage: Math.floor(Math.random() * 100),
            localProcurementValue: Math.floor(Math.random() * 1000000),
            constructionProgress: Math.floor(Math.random() * 100),
            exportPerformance: Math.floor(Math.random() * 500000),
            operationalStatus: "construction",
            workflowState: "draft"
          };

          await monitoringRecordRepository.create(record);
          recordsCount++;
        }
      }

      setProgress(`Successfully seeded 50 projects and ${recordsCount} monitoring records!`);
      alert('Mock historical data seeded successfully!');
    } catch (error) {
      console.error(error);
      setProgress('Failed to seed data.');
      alert('Error during seeding. Check console.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="text-lg font-bold mb-4">Analytics Seeder</h3>
      <p className="text-sm text-slate-500 mb-4">
        Generate historical monitoring data, annual performance records, and forecast data for testing the Analytics Engine.
      </p>
      
      {progress && (
        <p className="text-sm font-semibold text-blue-600 mb-4">{progress}</p>
      )}

      <div className="space-y-4">
        <Button onClick={generateData} disabled={loading}>
          {loading ? 'Generating...' : 'Seed Historical Data'}
        </Button>
      </div>
    </div>
  );
};
