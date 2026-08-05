import { projectRepo } from "../repositories/projectRepository";
import { monitoringRecordRepository } from "../repositories/monitoringRepository";
import { kpiRepository } from "../repositories/monitoringRepository";
import { Project, MonitoringRecord, KPI } from "../../types";
import _ from "lodash";

export interface AnalyticsFilters {
  year?: number;
  quarter?: number;
  month?: number;
  regionId?: string;
  districtId?: string;
  sectorId?: string;
  countryId?: string;
  investmentType?: string;
  statusId?: string;
  officerId?: string;
  investorId?: string;
}

export class AnalyticsEngine {
  private async getFilteredData(filters?: AnalyticsFilters) {
    let projects = await projectRepo.getAll();
    let records = await monitoringRecordRepository.getAll();
    let kpis = await kpiRepository.getAll();

    if (filters) {
      if (filters.regionId) projects = projects.filter(p => p.regionId === filters.regionId);
      if (filters.districtId) projects = projects.filter(p => p.districtId === filters.districtId);
      if (filters.sectorId) projects = projects.filter(p => p.sectorId === filters.sectorId);
      if (filters.investorId) projects = projects.filter(p => p.investorId === filters.investorId);
      if (filters.officerId) projects = projects.filter(p => p.assignedOfficerId === filters.officerId);
      if (filters.statusId) projects = projects.filter(p => p.currentStatusId === filters.statusId);
      // add more filters as needed
    }

    const projectIds = new Set(projects.map(p => p.id));
    records = records.filter(r => projectIds.has(r.projectId));
    kpis = kpis.filter(k => projectIds.has(k.projectId));

    if (filters?.year) {
      records = records.filter(r => new Date(r.monitoringDate).getFullYear() === filters.year);
    }

    return { projects, records, kpis };
  }

  async getNationalOverview(filters?: AnalyticsFilters) {
    const { projects, records, kpis } = await this.getFilteredData(filters);

    const totalCommitment = _.sumBy(projects, 'investmentCommitment');
    
    // Group records by project and get the latest
    const latestRecordsByProject = _(records)
      .groupBy('projectId')
      .mapValues(projectRecords => _.maxBy(projectRecords, r => new Date(r.monitoringDate).getTime()))
      .values()
      .compact()
      .value();

    const totalRealization = _.sumBy(latestRecordsByProject, 'capitalInvested');
    const totalEmployment = _.sumBy(latestRecordsByProject, 'jobsCreated');
    const realizationPercentage = totalCommitment > 0 ? (totalRealization / totalCommitment) * 100 : 0;

    const delayedProjectsCount = projects.filter(p => (p.status as any) === 'suspended').length; // Simplification
    const activeProjectsCount = projects.filter(p => p.status === 'active').length;

    return {
      totalCommitment,
      totalRealization,
      realizationPercentage,
      totalEmployment,
      activeProjectsCount,
      delayedProjectsCount,
      projectCount: projects.length,
    };
  }

  async getPerformanceByRegion(filters?: AnalyticsFilters) {
    const { projects, records } = await this.getFilteredData(filters);

    const latestRecords = this.getLatestRecords(records);

    const regionalGroups = _.groupBy(projects, 'regionId');
    
    return Object.entries(regionalGroups).map(([regionId, regionProjects]) => {
      const commitment = _.sumBy(regionProjects, 'investmentCommitment');
      
      const regionProjectIds = new Set(regionProjects.map(p => p.id));
      const regionRecords = latestRecords.filter(r => regionProjectIds.has(r.projectId));
      
      const realization = _.sumBy(regionRecords, 'capitalInvested');
      const employment = _.sumBy(regionRecords, 'jobsCreated');
      
      return {
        regionId,
        regionName: regionProjects[0]?.regionName || 'Unknown',
        projectCount: regionProjects.length,
        commitment,
        realization,
        realizationPercentage: commitment > 0 ? (realization / commitment) * 100 : 0,
        employment
      };
    }).sort((a, b) => b.realization - a.realization);
  }

  async getPerformanceBySector(filters?: AnalyticsFilters) {
    const { projects, records } = await this.getFilteredData(filters);

    const latestRecords = this.getLatestRecords(records);

    const sectorGroups = _.groupBy(projects, 'sectorId');
    
    return Object.entries(sectorGroups).map(([sectorId, sectorProjects]) => {
      const commitment = _.sumBy(sectorProjects, 'investmentCommitment');
      
      const sectorProjectIds = new Set(sectorProjects.map(p => p.id));
      const sectorRecords = latestRecords.filter(r => sectorProjectIds.has(r.projectId));
      
      const realization = _.sumBy(sectorRecords, 'capitalInvested');
      const employment = _.sumBy(sectorRecords, 'jobsCreated');
      
      return {
        sectorId,
        sectorName: sectorProjects[0]?.sectorName || 'Unknown',
        projectCount: sectorProjects.length,
        commitment,
        realization,
        realizationPercentage: commitment > 0 ? (realization / commitment) * 100 : 0,
        employment
      };
    }).sort((a, b) => b.realization - a.realization);
  }

  async getHistoricalTrends(period: 'monthly' | 'quarterly' | 'annual', filters?: AnalyticsFilters) {
    const { records } = await this.getFilteredData(filters);
    
    const formatPeriod = (dateStr: string) => {
      const d = new Date(dateStr);
      if (period === 'annual') return `${d.getFullYear()}`;
      if (period === 'monthly') return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      if (period === 'quarterly') return `${d.getFullYear()}-Q${Math.floor(d.getMonth() / 3) + 1}`;
      return dateStr;
    };

    const grouped = _.groupBy(records, r => formatPeriod(r.monitoringDate));
    
    return Object.entries(grouped)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([periodKey, periodRecords]) => {
        return {
          period: periodKey,
          capitalInvested: _.sumBy(periodRecords, 'capitalInvested'),
          jobsCreated: _.sumBy(periodRecords, 'jobsCreated'),
          recordsCount: periodRecords.length
        };
      });
  }

  private getLatestRecords(records: MonitoringRecord[]) {
    return _(records)
      .groupBy('projectId')
      .mapValues(projectRecords => _.maxBy(projectRecords, r => new Date(r.monitoringDate).getTime()))
      .values()
      .compact()
      .value();
  }
}

export const analyticsEngine = new AnalyticsEngine();
