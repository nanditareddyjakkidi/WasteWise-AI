import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import ChartCard from '../components/charts/ChartCard';
import PageHeader from '../components/common/PageHeader';
import { monthlySalesTrend, peakWasteDays, topItems } from '../data/mockData';
import { formatCompactINR } from '../utils/formatters';

const categoryLoss = [
  { category: 'Biryani', loss: 18500 },
  { category: 'Curries', loss: 14400 },
  { category: 'Breads', loss: 8300 },
  { category: 'Beverages', loss: 6200 },
  { category: 'Desserts', loss: 5400 },
];

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        subtitle="Advanced waste intelligence and financial impact analysis."
      />

      <section className="grid gap-4 xl:grid-cols-2">
        <ChartCard title="Monthly Waste Trend" subtitle="Waste cost trajectory over time.">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlySalesTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" />
              <YAxis tickFormatter={formatCompactINR} />
              <Tooltip formatter={(value) => formatCompactINR(value)} />
              <Area type="monotone" dataKey="wasteCost" stroke="#f97316" fill="#fed7aa" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Financial Loss by Category" subtitle="Estimated monthly loss due to waste.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryLoss}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="category" />
              <YAxis tickFormatter={formatCompactINR} />
              <Tooltip formatter={(value) => formatCompactINR(value)} />
              <Bar dataKey="loss" radius={[8, 8, 0, 0]} fill="#fb923c" />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Peak Waste Days" subtitle="Operational pressure and waste spikes.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={peakWasteDays}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="day" />
              <YAxis unit="kg" />
              <Tooltip />
              <Bar dataKey="wasteKg" radius={[8, 8, 0, 0]}>
                {peakWasteDays.map((day) => (
                  <Cell
                    key={day.day}
                    fill={day.day === 'Saturday' || day.day === 'Friday' ? '#f97316' : '#22c55e'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Item-level Performance" subtitle="Top-selling items vs waste contribution.">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={topItems.slice(0, 7)}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="item" tick={false} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sold" fill="#16a34a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>
    </div>
  );
}

export default AnalyticsPage;
