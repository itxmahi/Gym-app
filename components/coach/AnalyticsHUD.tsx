"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { name: "01", val: 4000 },
  { name: "02", val: 3000 },
  { name: "03", val: 2000 },
  { name: "04", val: 2780 },
  { name: "05", val: 1890 },
  { name: "06", val: 2390 },
  { name: "07", val: 3490 },
  { name: "08", val: 4000 },
  { name: "09", val: 3000 },
  { name: "10", val: 2000 },
  { name: "11", val: 2780 },
  { name: "12", val: 5890 },
];

export default function AnalyticsHUD() {
  return (
    <div className="h-64 w-full mt-10">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <defs>
             <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#7000ff" />
                <stop offset="100%" stopColor="#00f0ff" />
             </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
          <XAxis 
             dataKey="name" 
             axisLine={false} 
             tickLine={false} 
             tick={{ fontSize: 9, fontWeight: 900, fill: '#333' }} 
             dy={10} 
          />
          <YAxis hide />
          <Tooltip 
             contentStyle={{ 
                backgroundColor: 'rgba(0,0,0,0.95)', 
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: '16px',
                fontSize: '9px',
                fontWeight: 900,
                color: '#fff',
                fontFamily: 'monospace'
             }} 
             itemStyle={{ color: '#00f0ff' }}
             cursor={{ stroke: '#00f0ff', strokeWidth: 1, strokeDasharray: '4 4' }}
          />
          <Line 
             type="monotone" 
             dataKey="val" 
             stroke="url(#lineGradient)" 
             strokeWidth={3} 
             dot={{ r: 4, fill: "#00f0ff", strokeWidth: 0 }} 
             activeDot={{ r: 6, strokeWidth: 0, fill: "#fff" }} 
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
