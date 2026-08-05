import { analyticsEngine, AnalyticsFilters } from "./analyticsEngine";
import _ from "lodash";

export class ForecastEngine {
  /**
   * Generates a simple linear regression forecast based on historical trends
   */
  async getInvestmentRealizationForecast(filters?: AnalyticsFilters, monthsAhead: number = 12) {
    const historical = await analyticsEngine.getHistoricalTrends('monthly', filters);
    
    if (historical.length < 2) {
      return { historical, forecast: [] }; // Not enough data
    }

    // Prepare data for linear regression (y = mx + c)
    // x = time index, y = cumulative capital invested
    let cumulative = 0;
    const dataPoints = historical.map((h, index) => {
      cumulative += h.capitalInvested;
      return {
        x: index,
        y: cumulative,
        period: h.period
      };
    });

    const n = dataPoints.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
    
    dataPoints.forEach(point => {
      sumX += point.x;
      sumY += point.y;
      sumXY += point.x * point.y;
      sumXX += point.x * point.x;
    });

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // Generate forecast
    const forecast = [];
    const lastPoint = dataPoints[dataPoints.length - 1];
    
    let lastDate = new Date(`${lastPoint.period}-01`);
    
    for (let i = 1; i <= monthsAhead; i++) {
      lastDate.setMonth(lastDate.getMonth() + 1);
      const nextX = lastPoint.x + i;
      const predictedY = slope * nextX + intercept;
      
      forecast.push({
        period: `${lastDate.getFullYear()}-${String(lastDate.getMonth() + 1).padStart(2, '0')}`,
        predictedCapitalInvested: Math.max(0, predictedY), // cannot be negative
      });
    }

    return {
      historical: dataPoints,
      forecast
    };
  }
}

export const forecastEngine = new ForecastEngine();
