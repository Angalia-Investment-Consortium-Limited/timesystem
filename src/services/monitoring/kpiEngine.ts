import { projectRepo } from "../repositories/projectRepository";
import { kpiRepository, monitoringRecordRepository, milestoneRepository } from "../repositories/monitoringRepository";
import { KPI } from "../../types";

export class KPIEngine {
  /**
   * Recalculates all KPIs for a given project.
   */
  async calculateForProject(projectId: string): Promise<KPI> {
    const project = await projectRepo.getById(projectId);
    if (!project) throw new Error("Project not found");

    // Fetch related data
    const records = await monitoringRecordRepository.getAll();
    const projectRecords = records.filter(r => r.projectId === projectId);
    
    const milestones = await milestoneRepository.getAll();
    const projectMilestones = milestones.filter(m => m.projectId === projectId);

    // Calculate Investment Realization
    const latestRecord = projectRecords.sort((a, b) => 
      new Date(b.monitoringDate).getTime() - new Date(a.monitoringDate).getTime()
    )[0];

    const capitalInvested = latestRecord?.capitalInvested || 0;
    const commitment = project.investmentCommitment || 0;
    
    let realizationPercentage = 0;
    let capitalRemaining = commitment;
    let budgetVariance = 0;

    if (commitment > 0) {
      realizationPercentage = (capitalInvested / commitment) * 100;
      capitalRemaining = Math.max(0, commitment - capitalInvested);
      // Simplify budget variance for now: just based on over-investment
      budgetVariance = capitalInvested > commitment ? capitalInvested - commitment : 0;
    }

    // Calculate Milestone Completion
    const totalMilestones = projectMilestones.length;
    const completedMilestones = projectMilestones.filter(m => m.status === "completed").length;
    const milestoneCompletionPercentage = totalMilestones > 0 
      ? (completedMilestones / totalMilestones) * 100 
      : 0;

    // Calculate overall project completion
    // We average milestone completion and the latest officer progress assessment
    const officerProgress = latestRecord?.progressPercentage || 0;
    const projectCompletionPercentage = totalMilestones > 0 
      ? (milestoneCompletionPercentage + officerProgress) / 2
      : officerProgress;

    // Employment
    const jobsCreated = latestRecord?.jobsCreated || 0;

    // Schedule variance (mock logic: negative if delayed)
    let scheduleVariance = 0;
    const delayedMilestones = projectMilestones.filter(m => m.status === "delayed").length;
    if (delayedMilestones > 0) {
      scheduleVariance = - (delayedMilestones * 5); // 5% off per delayed milestone
    }

    const kpiData: Omit<KPI, "id" | "createdAt" | "updatedAt" | "isDeleted"> = {
      projectId,
      investmentRealizationPercentage: realizationPercentage,
      capitalRemaining,
      budgetVariance,
      scheduleVariance,
      employmentAchievementPercentage: jobsCreated > 0 ? 100 : 0, // Mock: 100% if any jobs created
      milestoneCompletionPercentage,
      projectCompletionPercentage,
      lastCalculatedAt: new Date().toISOString(),
    };

    // Check if KPI record exists for this project
    const allKpis = await kpiRepository.getAll();
    const existingKpi = allKpis.find(k => k.projectId === projectId);

    if (existingKpi && existingKpi.id) {
      await kpiRepository.update(existingKpi.id, kpiData);
      return { ...existingKpi, ...kpiData };
    } else {
      const kpiId = await kpiRepository.create(kpiData);
      return { id: kpiId, isDeleted: false, ...kpiData };
    }
  }

  /**
   * Recalculates KPIs for all active projects.
   * Useful for nightly batch jobs.
   */
  async calculateForAllProjects(): Promise<void> {
    const projects = await projectRepo.getAll();
    for (const p of projects) {
      if (p.id) {
        await this.calculateForProject(p.id);
      }
    }
  }
}

export const kpiEngine = new KPIEngine();
