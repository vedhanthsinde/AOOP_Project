import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { formatCurrency } from '../utils/formatters';

const dataByTimeframe = {
  '1d': [
    { label: '00:00', green: 800, red: 400 },
    { label: '04:00', green: 1400, red: 900 },
    { label: '08:00', green: 2200, red: 1800 },
    { label: '12:00', green: 2900, red: 1200 },
    { label: '16:00', green: 3700, red: 2400 },
    { label: '20:00', green: 3100, red: 1900 },
    { label: '23:59', green: 2600, red: 1400 },
  ],
  '1w': [
    { label: 'May 01', green: 1500, red: 2400 },
    { label: 'May 02', green: 2700, red: 1600 },
    { label: 'May 03', green: 1800, red: 2900 },
    { label: 'May 04', green: 2900, red: 1300 },
    { label: 'May 05', green: 2400, red: 2800 },
    { label: 'May 06', green: 3700, red: 1200 }, // Peak badge in Image 1
    { label: 'May 07', green: 2800, red: 2200 },
  ],
  '1m': [
    { label: 'Week 1', green: 5200, red: 3100 },
    { label: 'Week 2', green: 8400, red: 4200 },
    { label: 'Week 3', green: 12800, red: 6900 },
    { label: 'Week 4', green: 16400, red: 9200 },
  ],
  '3m': [
    { label: 'Mar', green: 18400, red: 11200 },
    { label: 'Apr', green: 22600, red: 14100 },
    { label: 'May', green: 31250, red: 16800 },
  ],
  '1y': [
    { label: 'Q1', green: 42000, red: 28000 },
    { label: 'Q2', green: 65000, red: 39000 },
    { label: 'Q3', green: 89000, red: 54000 },
    { label: 'Q4', green: 118000, red: 72000 },
  ],
  'All': [
    { label: '2024', green: 68000, red: 42000 },
    { label: '2025', green: 124000, red: 78000 },
    { label: '2026', green: 198000, red: 114000 },
  ],
};

const CustomTooltip = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 text-white text-xs px-3 py-1.5 rounded-xl shadow-xl font-bold font-mono">
        {formatCurrency(payload[0].value)}
      </div>
    );
  }
  return null;
};

export const AnalyticsSplineChart = () => {
  const [timeframe, setTimeframe] = useState('1w');
  const chartData = dataByTimeframe[timeframe] || dataByTimeframe['1w'];

  const timeframes = ['1d', '1w', '1m', '3m', '1y', 'All'];

  return (
    <div className="bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-sm flex flex-col justify-between">
      {/* Chart container with peak indicator badge */}
      <div className="relative h-64 sm:h-72 w-full">
        {/* Floating highlight badge matching Image 1: ₹3,700.00 at May 06 */}
        {timeframe === '1w' && (
          <div className="absolute top-2 right-[20%] z-20 hidden sm:flex items-center px-2.5 py-1 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-bold shadow-md animate-fade-in font-mono">
            ₹3,700.00
          </div>
        )}

        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 15, right: 10, left: -20, bottom: 0 }}>
            <defs>
              {/* Green/Cyan curve gradient matching Image 1 */}
              <linearGradient id="splineGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#818CF8" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#818CF8" stopOpacity={0.0} />
              </linearGradient>
              {/* Red/Coral curve gradient matching Image 1 */}
              <linearGradient id="splineRed" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#FF6B6B" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#FF6B6B" stopOpacity={0.0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={true} horizontal={false} stroke="#F1F5F9" opacity={0.8} />

            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 11, fill: '#94A3B8' }}
              dy={10}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: '#94A3B8' }}
              tickFormatter={(v) => (v >= 1000 ? `₹${(v / 1000).toFixed(0)}k` : `₹${v}`)}
            />
            <Tooltip content={<CustomTooltip />} />

            {/* Red / Coral wave */}
            <Area
              type="monotone"
              dataKey="red"
              stroke="#FF4757"
              strokeWidth={2.5}
              fill="url(#splineRed)"
              dot={false}
            />

            {/* Green / Indigo wave */}
            <Area
              type="monotone"
              dataKey="green"
              stroke="#2ED573"
              strokeWidth={2.5}
              fill="url(#splineGreen)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Timeframe pill selector matching Image 1 */}
      <div className="flex items-center justify-center gap-1.5 pt-4 mt-2 border-t border-slate-100 dark:border-slate-800">
        {timeframes.map((tf) => (
          <button
            key={tf}
            type="button"
            onClick={() => setTimeframe(tf)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
              timeframe === tf
                ? 'bg-[#FF8A65] text-white shadow-sm shadow-[#FF8A65]/30'
                : 'text-slate-400 hover:text-slate-800 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>
    </div>
  );
};
