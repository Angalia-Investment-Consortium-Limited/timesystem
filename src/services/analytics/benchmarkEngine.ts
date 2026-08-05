import { analyticsEngine, AnalyticsFilters } from "./analyticsEngine";

export class BenchmarkEngine {
  /**
   * Compare two sets of filters (e.g., Region A vs Region B)
   */
  async compare(filtersA: AnalyticsFilters, filtersB: AnalyticsFilters, labelA: string, labelB: string) {
    const dataA = await analyticsEngine.getNationalOverview(filtersA);
    const dataB = await analyticsEngine.getNationalOverview(filtersB);

    return {
      entityA: {
        label: labelA,
        ...dataA
      },
      entityB: {
        label: labelB,
        ...dataB
      },
      variance: {
        commitment: dataA.totalCommitment - dataB.totalCommitment,
        realization: dataA.totalRealization - dataB.totalRealization,
        realizationPercentage: dataA.realizationPercentage - dataB.realizationPercentage,
        employment: dataA.totalEmployment - dataB.totalEmployment,
      }
    };
  }

  async getRegionRankings(metric: 'realization' | 'employment' | 'commitment' = 'realization') {
    const regions = await analyticsEngine.getPerformanceByRegion();
    return regions.sort((a, b) => b[metric] - a[metric]).map((r, index) => ({
      rank: index + 1,
      ...r
    }));
  }
  
  async getSectorRankings(metric: 'realization' | 'employment' | 'commitment' = 'realization') {
    const sectors = await analyticsEngine.getPerformanceBySector();
    return sectors.sort((a, b) => b[metric] - a[metric]).map((s, index) => ({
      rank: index + 1,
      ...s
    }));
  }
}

export const benchmarkEngine = new BenchmarkEngine();
