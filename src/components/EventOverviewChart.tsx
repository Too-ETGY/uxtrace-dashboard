import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

import { getChartConfig } from '../utils/chart';
import type { EventType } from '../config/config';

type Props = {
  eventType: EventType;
  data: any[];
};

export function EventOverviewChart({ eventType, data }: Props) {
  const { categories, colors } = getChartConfig(eventType);

  // Custom tooltip to show real values
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-300 rounded shadow-sm">
          <p className="font-medium mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="p-4">
      <ResponsiveContainer width="100%" height={350} className="d-flex justify-center">
        <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <XAxis 
            dataKey="name" 
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: '#e0e0e0' }}
            interval='preserveStartEnd'
          />
          <YAxis
            domain={[0, 'dataMax + 1']}
            allowDecimals={false}
            tick={{ fontSize: 11 }}
            tickLine={false}
            axisLine={{ stroke: '#e0e0e0' }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            iconType="square"
            wrapperStyle={{ fontSize: '12px' }}
          />

          {categories.map((cat, i) => (
            <Line
              key={cat}
              type="monotone"
              dataKey={cat}
              stroke={colors[i]}
              dot={data.length <= 10} // Show dots if data is short
              strokeWidth={1.5}
              connectNulls={true} // Connect lines even if there are null values
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}