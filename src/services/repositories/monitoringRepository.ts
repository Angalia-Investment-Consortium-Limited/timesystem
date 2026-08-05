import { BaseRepository } from "./baseRepository";
import {
  MonitoringPlan,
  MonitoringRecord,
  Milestone,
  RiskRegister,
  SiteVisit,
  ProjectHealth,
  KPI,
  ExecutiveAlert,
  MonitoringReport
} from "../../types";

export class MonitoringPlanRepository extends BaseRepository<MonitoringPlan> {
  constructor() {
    super("monitoringPlans");
  }
}

export class MonitoringRecordRepository extends BaseRepository<MonitoringRecord> {
  constructor() {
    super("monitoringRecords");
  }
}

export class MilestoneRepository extends BaseRepository<Milestone> {
  constructor() {
    super("milestones");
  }
}

export class RiskRegisterRepository extends BaseRepository<RiskRegister> {
  constructor() {
    super("riskRegister");
  }
}

export class SiteVisitRepository extends BaseRepository<SiteVisit> {
  constructor() {
    super("siteVisits");
  }
}

export class ProjectHealthRepository extends BaseRepository<ProjectHealth> {
  constructor() {
    super("projectHealth");
  }
}

export class KPIRepository extends BaseRepository<KPI> {
  constructor() {
    super("kpis");
  }
}

export class ExecutiveAlertRepository extends BaseRepository<ExecutiveAlert> {
  constructor() {
    super("executiveAlerts");
  }
}

export class MonitoringReportRepository extends BaseRepository<MonitoringReport> {
  constructor() {
    super("monitoringReports");
  }
}

// Export singletons for easy usage
export const monitoringPlanRepository = new MonitoringPlanRepository();
export const monitoringRecordRepository = new MonitoringRecordRepository();
export const milestoneRepository = new MilestoneRepository();
export const riskRegisterRepository = new RiskRegisterRepository();
export const siteVisitRepository = new SiteVisitRepository();
export const projectHealthRepository = new ProjectHealthRepository();
export const kpiRepository = new KPIRepository();
export const executiveAlertRepository = new ExecutiveAlertRepository();
export const monitoringReportRepository = new MonitoringReportRepository();
