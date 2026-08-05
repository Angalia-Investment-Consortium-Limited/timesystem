import React from 'react';
import { BaseChart } from './BaseChart';
import type { EChartsOption } from 'echarts';

interface BarChartProps {
  title?: string;
  xAxisData: string[];
  series: {
    name: string;
    data: number[];
    stack?: string;
  }[];
  height?: string | number;
  horizontal?: boolean;
}

export const BarChart: React.FC<BarChartProps> = ({ title, xAxisData, series, height, horizontal }) => {
  const option: EChartsOption = {
    title: title ? { text: title, textStyle: { fontSize: 16, fontWeight: 'normal' } } : undefined,
    legend: {
      data: series.map(s => s.name),
      bottom: 0
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      containLabel: true
    },
    xAxis: horizontal ? { type: 'value' } : { type: 'category', data: xAxisData },
    yAxis: horizontal ? { type: 'category', data: xAxisData } : { type: 'value' },
    series: series.map(s => ({
      name: s.name,
      type: 'bar',
      data: s.data,
      stack: s.stack,
      itemStyle: { borderRadius: horizontal ? [0, 4, 4, 0] : [4, 4, 0, 0] }
    }))
  };

  return <BaseChart option={option} height={height} />;
};
