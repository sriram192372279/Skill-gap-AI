import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell
} from 'recharts';

interface ChartProps {
  data: { name: string; value: number }[];
}

export function SkillRadar({ data }: ChartProps) {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
          <PolarGrid stroke="oklch(0.3 0.04 250)" />
          <PolarAngleAxis 
            dataKey="name" 
            tick={{ fill: 'oklch(0.95 0.01 250)', fontSize: 12 }} 
          />
          <Radar
            name="Skills"
            dataKey="value"
            stroke="oklch(0.6 0.2 250)"
            fill="oklch(0.6 0.2 250)"
            fillOpacity={0.6}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CategoryBar({ data }: ChartProps) {
  const COLORS = ['oklch(0.6 0.2 250)', 'oklch(0.7 0.2 300)', 'oklch(0.5 0.15 250)', 'oklch(0.4 0.1 250)'];

  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical">
          <XAxis type="number" domain={[0, 100]} hide />
          <YAxis 
            dataKey="name" 
            type="category" 
            tick={{ fill: 'oklch(0.95 0.01 250)', fontSize: 12 }}
            width={100}
          />
          <Tooltip 
            contentStyle={{ backgroundColor: 'oklch(0.16 0.03 250)', border: 'none', borderRadius: '8px' }}
            itemStyle={{ color: 'white' }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]}>
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
