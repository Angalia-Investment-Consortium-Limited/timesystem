import React from 'react';
import { BaseChart } from './BaseChart';
import type { EChartsOption } from 'echarts';

interface PieChartProps {
  title?: string;
  data: { name: string; value: number }[];
  height?: string | number;
  donut?: boolean;
}

export const PieChart: React.FC<PieChartProps> = ({ title, data, height, donut }) => {
  const option: EChartsOption = {
    title: title ? { text: title, textStyle: { fontSize: 16, fontWeight: 'normal' }, left: 'center' } : undefined,
    tooltip: {
      trigger: 'item',
      formatter: '{b}: {c} ({d}%)'
    },
    legend: {
      orient: 'vertical',
      left: 'left',
    },
    series: [
      {
        type: 'pie',
        radius: donut ? ['40%', '70%'] : '70%',
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 10,
          borderColor: '#fff',
          borderWidth: 2
        },
        label: {
          show: false,
          position: 'center'
        },
        emphasis: {
          label: {
            show: donut,
            fontSize: 20,
            fontWeight: 'bold'
          }
        },
        labelLine: {
          show: false
        },
        data: data
      }
    ]
  };

  return <BaseChart option={option} height={height} />;
};
