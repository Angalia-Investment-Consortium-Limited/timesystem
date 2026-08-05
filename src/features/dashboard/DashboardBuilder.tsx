import React, { useState, useEffect } from 'react';
import GridLayout from 'react-grid-layout';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const ReactGridLayout = GridLayout as any;

export const DashboardBuilder = () => {
  const [layout, setLayout] = useState([
    { i: 'overview', x: 0, y: 0, w: 12, h: 2 },
    { i: 'trends', x: 0, y: 2, w: 8, h: 4 },
    { i: 'regions', x: 8, y: 2, w: 4, h: 4 }
  ]);
  
  const [isEditing, setIsEditing] = useState(false);

  const onLayoutChange = (newLayout: any) => {
    setLayout(newLayout);
  };

  const saveLayout = () => {
    setIsEditing(false);
    alert('Layout saved successfully to Firestore (mocked).');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Builder</h1>
          <p className="text-slate-500 mt-2">Personalize your workspace layout.</p>
        </div>
        <div className="flex gap-2">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>Cancel</Button>
              <Button onClick={saveLayout}>Save Layout</Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Edit Layout</Button>
          )}
        </div>
      </div>

      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 min-h-[600px]">
        <ReactGridLayout 
          className="layout" 
          layout={layout} 
          cols={12} 
          rowHeight={100} 
          width={1200}
          onLayoutChange={onLayoutChange}
          isDraggable={isEditing}
          isResizable={isEditing}
        >
          <div key="overview" className="bg-white border rounded shadow-sm flex flex-col p-4">
            <h3 className="font-bold border-b pb-2 mb-2">Executive Overview Widget</h3>
            <div className="flex-1 bg-slate-50 rounded flex items-center justify-center text-slate-400">KPIs Content</div>
          </div>
          <div key="trends" className="bg-white border rounded shadow-sm flex flex-col p-4">
            <h3 className="font-bold border-b pb-2 mb-2">Realization Trends Widget</h3>
            <div className="flex-1 bg-slate-50 rounded flex items-center justify-center text-slate-400">Line Chart Content</div>
          </div>
          <div key="regions" className="bg-white border rounded shadow-sm flex flex-col p-4">
            <h3 className="font-bold border-b pb-2 mb-2">Regional Heat Map Widget</h3>
            <div className="flex-1 bg-slate-50 rounded flex items-center justify-center text-slate-400">Map Content</div>
          </div>
        </ReactGridLayout>
      </div>
    </div>
  );
};
