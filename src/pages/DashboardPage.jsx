import { useEffect, useState } from 'react';
import { Leaf, Recycle } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import ChartCard from '../components/charts/ChartCard';
import MetricCard from '../components/common/MetricCard';
import PageHeader from '../components/common/PageHeader';
import SkeletonCard from '../components/common/SkeletonCard';
import {
  branchComparison,
  monthlySalesTrend,
  topItems,
  topMetrics,
  wasteVsRevenue,
} from '../data/mockData';
import { formatCompactINR } from '../utils/formatters';

const palette = ['#16a34a', '#22c55e', '#f97316', '#fdba74', '#84cc16', '#65a30d'];

function DashboardPage() {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 700);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        subtitle="Monitor restaurant sales and AI-driven food waste forecasts across branches."
      />

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-700 via-green-600 to-orange-500 p-6 text-white shadow-soft">
        <img
          src="https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=1200&q=60"
          alt="Restaurant kitchen"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10">
          <p className="mb-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
            <Leaf className="h-3.5 w-3.5" />
            Sustainability Insights
          </p>
          <h1 className="max-w-2xl text-2xl font-bold sm:text-3xl">
            AI Powered Food Waste Reduction for Restaurants
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-white/90 sm:text-base">
            Ananta's Kitchen & Bar uses WasteWise AI to optimize prep, reduce spoilage, and improve profitability across branches.
          </p>
          <div className="mt-4 flex flex-wrap gap-3 text-sm">
            <button onClick={() => navigate('/analytics')} className="rounded-full bg-white/15 px-3 py-1 hover:bg-white/25">12.8% waste cost reduction</button>
            <button onClick={() => navigate('/upload')} className="rounded-full bg-white/15 px-3 py-1 hover:bg-white/25">Real-time sales sync</button>
            <button onClick={() => navigate('/branches')} className="rounded-full bg-white/15 px-3 py-1 hover:bg-white/25">Multi-branch analytics</button>
          </div>
        </div>
      </section>

      {loading ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
          <SkeletonCard />
        </section>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {topMetrics.map((metric) => (
            <MetricCard key={metric.key} metric={metric} />
          ))}
        </section>
      )}

      {loading ? (
        <section className="grid gap-4 xl:grid-cols-2">
          <SkeletonCard className="h-96" />
          <SkeletonCard className="h-96" />
          <SkeletonCard className="h-96" />
          <SkeletonCard className="h-96" />
        </section>
      ) : (
        <section className="grid gap-4 xl:grid-cols-2">
          <ChartCard title="Monthly Sales Trend" subtitle="Revenue trajectory with projected waste cost.">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlySalesTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="month" />
                <YAxis tickFormatter={formatCompactINR} />
                <Tooltip formatter={(value) => formatCompactINR(value)} />
                <Line type="monotone" dataKey="sales" stroke="#16a34a" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="wasteCost" stroke="#f97316" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Waste vs Revenue" subtitle="Weekly waste cost compared to generated revenue.">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={wasteVsRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" />
                <YAxis tickFormatter={formatCompactINR} />
                <Tooltip formatter={(value) => formatCompactINR(value)} />
                <Bar dataKey="revenue" fill="#16a34a" radius={[6, 6, 0, 0]} />
                <Bar dataKey="waste" fill="#f97316" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Branch Comparison" subtitle="Waste % and sales contribution by branch.">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={branchComparison}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="branch" />
                <YAxis yAxisId="left" tickFormatter={formatCompactINR} />
                <YAxis yAxisId="right" orientation="right" unit="%" />
                <Tooltip formatter={(value, name) => (name === 'sales' ? formatCompactINR(value) : `${value}%`)} />
                <Bar yAxisId="left" dataKey="sales" fill="#15803d" radius={[6, 6, 0, 0]} />
                <Bar yAxisId="right" dataKey="wastePct" fill="#fb923c" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <ChartCard title="Top 10 Selling Items" subtitle="Fast-moving menu items this month.">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topItems} layout="vertical" margin={{ left: 30 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" />
                <YAxis dataKey="item" type="category" width={150} />
                <Tooltip />
                <Bar dataKey="sold" radius={[0, 8, 8, 0]}>
                  {topItems.map((entry, idx) => (
                    <Cell key={entry.item} fill={palette[idx % palette.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        </section>
      )}

      <section className="card-surface flex items-start gap-3 p-4 text-slate-700">
        <div className="rounded-lg bg-emerald-100 p-2 text-emerald-700">
          <Recycle className="h-5 w-5" />
        </div>
        <p className="text-sm">
          WasteWise AI estimates this network can prevent <span className="font-semibold">275 kg food waste</span> in March by applying current demand recommendations.
        </p>
      </section>
    </div>
  );
}

export default DashboardPage;
