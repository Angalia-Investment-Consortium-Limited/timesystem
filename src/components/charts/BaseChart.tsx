import React from 'react';
import ReactECharts from 'echarts-for-react';
import type { EChartsOption } from 'echarts';

export interface BaseChartProps {
  option: EChartsOption;
  height?: string | number;
  className?: string;
  onEvents?: Record<string, (params: any) => void>;
}

export const BaseChart: React.FC<BaseChartProps> = ({ 
  option, 
  height = 400, 
  className,
  onEvents 
}) => {
  const defaultOption: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' }
    },
    toolbox: {
      feature: {
        saveAsImage: { title: 'Save' },
        dataView: { readOnly: false, title: 'Data View', lang: ['Data View', 'Close', 'Refresh'] },
        magicType: { type: ['line', 'bar'], title: { line: 'Line', bar: 'Bar' } },
        restore: { title: 'Restore' }
      }
    },
    // Adding default styling that matches the app's theme
    color: ['#0f172a', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'],
  };

  const finalOption = {
    ...defaultOption,
    ...option,
    tooltip: { ...defaultOption.tooltip, ...option.tooltip },
    toolbox: (option.toolbox as any) === false ? undefined : { ...defaultOption.toolbox, ...(option.toolbox as any) }
  };

  return (
    <div className={`w-full rounded-xl bg-white border border-slate-200 shadow-sm p-4 ${className || ''}`}>
      <ReactECharts
        option={finalOption}
        style={{ height, width: '100%' }}
        onEvents={onEvents}
        notMerge={true}
        lazyUpdate={true}
      />
    </div>
  );
};
