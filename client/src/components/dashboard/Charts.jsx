import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import Card, { CardContent, CardHeader, CardTitle } from '../ui/Card';
import { easeOut } from '../../utils/motion';

const CHART_COLORS = [
  '#2563eb',
  '#0ea5e9',
  '#14b8a6',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
];

const STATUS_COLORS = {
  Active: '#16a34a',
  Inactive: '#d97706',
  Graduated: '#2563eb',
};

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-[12px] border border-border bg-(--color-surface-elevated) px-3 py-2 shadow-(--shadow-md) text-sm">
      {label && (
        <p className="font-medium text-text mb-1">{label}</p>
      )}
      {payload.map((entry) => (
        <p key={entry.name} className="text-text-secondary">
          {entry.name}:{' '}
          <span className="font-medium text-text">
            {entry.value}
          </span>
        </p>
      ))}
    </div>
  );
}

function ChartShell({ children, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: easeOut }}
      className="h-full"
    >
      {children}
    </motion.div>
  );
}

export function EnrollmentChart({ data = [] }) {
  return (
    <ChartShell>
      <Card className="h-full" hover>
        <CardHeader>
          <CardTitle>Student Enrollment</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            Registrations over time
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            {data.length === 0 ? (
              <EmptyChart />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                  <defs>
                    <linearGradient id="enrollFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity={0.28} />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--color-border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                    allowDecimals={false}
                  />
                  <Tooltip content={<ChartTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="count"
                    name="Students"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    fill="url(#enrollFill)"
                    animationDuration={900}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </ChartShell>
  );
}

export function DepartmentChart({ data = [] }) {
  return (
    <ChartShell delay={0.06}>
      <Card className="h-full" hover>
        <CardHeader>
          <CardTitle>Department Distribution</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            Students by department
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            {data.length === 0 ? (
              <EmptyChart />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={58}
                    outerRadius={88}
                    paddingAngle={3}
                    animationDuration={800}
                  >
                    {data.map((_, index) => (
                      <Cell
                        key={index}
                        fill={CHART_COLORS[index % CHART_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-2 justify-center">
            {data.map((item, i) => (
              <div
                key={item.name}
                className="flex items-center gap-1.5 text-xs text-text-secondary"
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ background: CHART_COLORS[i % CHART_COLORS.length] }}
                />
                {item.name}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </ChartShell>
  );
}

export function StatusChart({ data = [] }) {
  return (
    <ChartShell delay={0.1}>
      <Card className="h-full" hover>
        <CardHeader>
          <CardTitle>Student Status</CardTitle>
          <p className="text-sm text-text-muted mt-0.5">
            Active, inactive & graduated
          </p>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            {data.length === 0 ? (
              <EmptyChart />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={88}
                    paddingAngle={2}
                    animationDuration={800}
                  >
                    {data.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={STATUS_COLORS[entry.name] || '#6b7280'}
                      />
                    ))}
                  </Pie>
                  <Tooltip content={<ChartTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </CardContent>
      </Card>
    </ChartShell>
  );
}

function EmptyChart() {
  return (
    <div className="h-full flex items-center justify-center text-sm text-text-muted">
      No data available yet
    </div>
  );
}
