import React, { useEffect, useState } from 'react';
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import tanzaniaGeoJson from '../../assets/tanzania.json';

interface MapChartProps {
  title?: string;
  height?: string | number;
  data?: { name: string; value: number }[];
  onRegionClick?: (regionName: string) => void;
}

export const MapChart: React.FC<MapChartProps> = ({ title, height = 600, data = [], onRegionClick }) => {
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    // Register the map geometry with ECharts
    echarts.registerMap('Tanzania', tanzaniaGeoJson as any);
    setMapLoaded(true);
  }, []);

  if (!mapLoaded) {
    return <div className="h-[600px] w-full bg-slate-50 animate-pulse rounded-xl flex items-center justify-center text-slate-400">Loading Map Data...</div>;
  }

  const option = {
    title: title ? { text: title, left: 'center' } : undefined,
    tooltip: {
      trigger: 'item',
      formatter: '{b}<br/>{c} (Investments)'
    },
    visualMap: {
      min: 0,
      max: Math.max(...data.map(d => d.value), 100),
      text: ['High', 'Low'],
      realtime: false,
      calculable: true,
      inRange: {
        color: ['#e0f2fe', '#0284c7'] // matches app theme
      }
    },
    series: [
      {
        name: 'Tanzania Investments',
        type: 'map',
        map: 'Tanzania',
        roam: true, // allow zoom/pan
        emphasis: {
          label: {
            show: true
          }
        },
        data: data
      }
    ]
  };

  const onEvents = {
    click: (params: any) => {
      if (onRegionClick && params.name) {
        onRegionClick(params.name);
      }
    }
  };

  return (
    <div className="w-full rounded-xl bg-white border border-slate-200 shadow-sm p-4">
      <ReactECharts
        option={option}
        style={{ height, width: '100%' }}
        onEvents={onEvents}
      />
    </div>
  );
};
