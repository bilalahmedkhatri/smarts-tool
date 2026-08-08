"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';
import { YearlyData } from '../../lib/retirement-opportunity-cost-utils';

interface RetirementOpportunityCostChartProps {
  data: YearlyData[];
}

const formatCurrency = (value: number) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);

export default function RetirementOpportunityCostChart({ data }: RetirementOpportunityCostChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorEarly" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorLate" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#059669" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#059669" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
        <XAxis
          dataKey="age"
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#64748b', fontSize: 12 }}
          dy={10}
          label={{ value: 'Age', position: 'insideBottom', offset: -5, fill: '#94a3b8', fontSize: 11 }}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          tick={{ fill: '#64748b', fontSize: 12 }}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          width={65}
        />
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: 'none',
            boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
            padding: '12px',
            fontFamily: 'inherit',
          }}
          formatter={(value: any, name: any) => [
            formatCurrency(Number(value)),
            name === 'earlyValue' ? 'Early Strategy' : 'Late Strategy',
          ]}
          labelFormatter={(label) => `Age ${label}`}
        />
        <Legend verticalAlign="top" height={36} iconType="circle" />
        <Area
          type="monotone"
          dataKey="earlyValue"
          name="earlyValue"
          stroke="#4f46e5"
          strokeWidth={2.5}
          fillOpacity={1}
          fill="url(#colorEarly)"
        />
        <Area
          type="monotone"
          dataKey="lateValue"
          name="lateValue"
          stroke="#059669"
          strokeWidth={2.5}
          fillOpacity={1}
          fill="url(#colorLate)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
