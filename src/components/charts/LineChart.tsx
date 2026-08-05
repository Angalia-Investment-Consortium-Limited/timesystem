import React from 'react';
import { BaseChart } from './BaseChart';
import type { EChartsOption } from 'echarts';

interface LineChartProps {
  title?: string;
  xAxisData: string[];
  series: {
    name: string;
    data: number[];
    smooth?: boolean;
    areaStyle?: boolean;
  }[];
  height?: string | number;
}

export const LineChart: React.FC<LineChartProps> = ({ title, xAxisData, series, height }) => {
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
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: xAxisData
    },
    yAxis: {
      type: 'value'
    },
    series: series.map(s => ({
      name: s.name,
      type: 'line',
      data: s.data,
      smooth: s.smooth !== false, // default smooth
      areaStyle: s.areaStyle ? { opacity: 0.2 } : undefined
    }))
  };

  return <BaseChart option={option} height={height} />;
};
