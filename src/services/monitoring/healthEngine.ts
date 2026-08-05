import { projectHealthRepository, kpiRepository, riskRegisterRepository, monitoringRecordRepository, executiveAlertRepository } from "../repositories/monitoringRepository";
import { ProjectHealth, ExecutiveAlert } from "../../types";

export class HealthEngine {
  /**
   * Assesses and updates the health of a project based on its KPIs and risks.
   */
  async assessProjectHealth(projectId: string): Promise<ProjectHealth> {
    // 1. Gather all required data
    const allKpis = await kpiRepository.getAll();
    const kpi = allKpis.find(k => k.projectId === projectId);
    
    const allRisks = await riskRegisterRepository.getAll();
    const projectRisks = allRisks.filter(r => r.projectId === projectId && r.status !== "closed");

    const allRecords = await monitoringRecordRepository.getAll();
    const records = allRecords.filter(r => r.projectId === projectId);

    let score = 100;
    const reasons: string[] = [];
    let scheduleHealth: "on_track" | "at_risk" | "delayed" = "on_track";
    let financialHealth: "on_track" | "at_risk" | "delayed" = "on_track";
    let complianceHealth: "compliant" | "minor_issues" | "major_issues" = "compliant";

    // 2. Assess Schedule
    if (kpi && kpi.scheduleVariance < -15) {
      scheduleHealth = "delayed";
      score -= 20;
      reasons.push("Significant schedule delay detected.");
    } else if (kpi && kpi.scheduleVariance < 0) {
      scheduleHealth = "at_risk";
      score -= 10;
      reasons.push("Minor schedule delays.");
    }

    // 3. Assess Financials
    if (kpi && kpi.budgetVariance > 0) {
      financialHealth = "at_risk";
      score -= 10;
      reasons.push("Project is over budget.");
    }

    // 4. Assess Risks (Compliance & Operational)
    const criticalRisks = projectRisks.filter(r => r.severity === "critical");
    const highRisks = projectRisks.filter(r => r.severity === "high");

    if (criticalRisks.length > 0) {
      complianceHealth = "major_issues";
      score -= 30;
      reasons.push(`${criticalRisks.length} critical risk(s) identified.`);
    } else if (highRisks.length > 0) {
      complianceHealth = "minor_issues";
      score -= 15;
      reasons.push(`${highRisks.length} high risk(s) identified.`);
    }

    // 5. Determine Overall Status
    let status: "excellent" | "good" | "moderate" | "needs_attention" | "critical" = "excellent";
    
    // Normalize score
    score = Math.max(0, Math.min(100, score));

    if (score >= 90) status = "excellent";
    else if (score >= 75) status = "good";
    else if (score >= 50) status = "moderate";
    else if (score >= 30) status = "needs_attention";
    else status = "critical";

    if (reasons.length === 0) {
      reasons.push("Project is performing within expected parameters.");
    }

    const healthData: Omit<ProjectHealth, "id" | "createdAt" | "updatedAt" | "isDeleted"> = {
      projectId,
      status,
      score,
      scheduleHealth,
      financialHealth,
      complianceHealth,
      reasons,
      lastCalculatedAt: new Date().toISOString(),
    };

    // Save or update
    let healthId;
    const allHealths = await projectHealthRepository.getAll();
    const existingHealth = allHealths.find(h => h.projectId === projectId);

    if (existingHealth && existingHealth.id) {
      await projectHealthRepository.update(existingHealth.id, healthData);
      healthId = existingHealth.id;
    } else {
      healthId = await projectHealthRepository.create(healthData);
    }
    
    // Generate Executive Alert if status is bad
    if (status === "critical" || status === "needs_attention") {
      await executiveAlertRepository.create({
        projectId: projectId,
        title: `Project Health ${status === "critical" ? "Critical" : "Needs Attention"}`,
        message: `Project health has dropped to ${status.replace("_", " ")}. Reasons: ${reasons.join(" ")}`,
        severity: status === "critical" ? "critical" : "warning",
        type: "high_risk",
        isRead: false
      });
    }

    return { id: healthId, isDeleted: false, ...healthData };
  }
}

export const healthEngine = new HealthEngine();
