import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function RiskBarChart({ activeAudit }) {
  if (!activeAudit) return null;

  const s1 = activeAudit.agentOne?.computedScore || 0;
  const s2 = activeAudit.agentTwo?.computedScore || 0;
  const s3 = activeAudit.agentThree?.computedScore || 0;
  const overallScore = Math.round((s1 + s2 + s3) / 3);

  const data = [
    {
      name: 'Risk',
      Commercial: Number((s1 / 3).toFixed(1)),
      Compliance: Number((s2 / 3).toFixed(1)),
      Adversarial: Number((s3 / 3).toFixed(1)),
      overallScore
    }
  ];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#090d16] border border-[#374151] rounded-lg px-3 py-1.5 shadow-2xl text-xs font-mono flex items-center gap-2">
          <span className="text-[#9ca3af] text-[10px] uppercase font-bold">Overall Risk:</span>
          <span className="text-white font-black text-sm">{payload[0].payload.overallScore}%</span>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-3.5 bg-[#090d16] rounded-full border border-[#1f2937] relative">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis type="category" dataKey="name" hide />
          <Tooltip 
            content={<CustomTooltip />} 
            cursor={{ fill: 'transparent' }} 
            wrapperStyle={{ zIndex: 9999 }}
          />
          <Bar dataKey="Commercial" stackId="a" fill="#fbbf24" radius={[999, 0, 0, 999]} />
          <Bar dataKey="Compliance" stackId="a" fill="#34d399" />
          <Bar dataKey="Adversarial" stackId="a" fill="#ef4444" radius={[0, 999, 999, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
