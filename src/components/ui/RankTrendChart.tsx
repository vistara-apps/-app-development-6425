import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface RankData {
  date: string;
  rank: number;
}

interface RankTrendChartProps {
  data: RankData[];
  title?: string;
}

export const RankTrendChart: React.FC<RankTrendChartProps> = ({ data, title }) => {
  return (
    <div className="bg-surface rounded-lg border shadow-card p-6">
      {title && (
        <h3 className="heading mb-4">{title}</h3>
      )}
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis 
              dataKey="date" 
              tick={{ fontSize: 12 }}
              tickFormatter={(value) => new Date(value).toLocaleDateString()}
            />
            <YAxis 
              tick={{ fontSize: 12 }}
              domain={[1, 100]}
              reversed
            />
            <Tooltip 
              labelFormatter={(value) => `Date: ${new Date(value).toLocaleDateString()}`}
              formatter={(value) => [`Rank ${value}`, 'Position']}
            />
            <Line 
              type="monotone" 
              dataKey="rank" 
              stroke="hsl(220, 90%, 50%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(220, 90%, 50%)', strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      
      <div className="mt-4 text-sm text-muted">
        <p>Lower rank numbers indicate better positioning in search results.</p>
      </div>
    </div>
  );
};