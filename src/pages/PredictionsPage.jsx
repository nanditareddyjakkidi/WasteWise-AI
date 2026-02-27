import { Lightbulb, PackageCheck, ShieldCheck } from 'lucide-react';
import {
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  RadialBar,
  RadialBarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  BarChart,
  Bar,
} from 'recharts';
import ChartCard from '../components/charts/ChartCard';
import PageHeader from '../components/common/PageHeader';
import { suggestions } from '../data/mockData';
import { formatINR } from '../utils/formatters';

const gaugeData = [{ name: 'Confidence', value: 88, fill: '#16a34a' }];
const wasteSplit = [
  { name: 'Prep Waste', value: 38, fill: '#16a34a' },
  { name: 'Plate Waste', value: 26, fill: '#f97316' },
  { name: 'Spoilage', value: 36, fill: '#84cc16' },
];
const orderPlan = [
  { item: 'Paneer', recommendedKg: 42, currentKg: 48 },
  { item: 'Rice', recommendedKg: 68, currentKg: 72 },
  { item: 'Chicken', recommendedKg: 51, currentKg: 58 },
  { item: 'Vegetables', recommendedKg: 39, currentKg: 44 },
];

function PredictionsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Predictions"
        subtitle="Tomorrow's AI waste forecast with confidence and ordering recommendations."
      />

      <section className="grid gap-4 md:grid-cols-3">
        <article className="card-surface p-5">
          <p className="text-sm text-slate-500">Predicted Waste</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">67 kg</p>
        </article>
        <article className="card-surface p-5">
          <p className="text-sm text-slate-500">Predicted Waste Cost</p>
          <p className="mt-2 text-3xl font-bold text-slate-900">{formatINR(14250)}</p>
        </article>
        <article className="card-surface p-5">
          <p className="text-sm text-slate-500">Expected Savings vs Last Week</p>
          <p className="mt-2 text-3xl font-bold text-emerald-700">{formatINR(3850)}</p>
        </article>
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <ChartCard title="Confidence Score" subtitle="AI prediction reliability for tomorrow.">
          <ResponsiveContainer width="100%" height="100%">
            <RadialBarChart innerRadius="70%" outerRadius="100%" barSize={22} data={gaugeData} startAngle={180} endAngle={0}>
              <RadialBar dataKey="value" cornerRadius={10} />
              <Tooltip />
            </RadialBarChart>
          </ResponsiveContainer>
          <p className="-mt-10 text-center text-3xl font-bold text-slate-900">88%</p>
        </ChartCard>

        <ChartCard title="Waste Composition" subtitle="Predicted category split.">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={wasteSplit} dataKey="value" cx="50%" cy="50%" outerRadius={95} label />
              <Legend />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <section className="card-surface p-5">
          <h3 className="text-base font-semibold text-slate-900">Waste Reduction Suggestions</h3>
          <div className="mt-4 space-y-3 text-sm">
            {suggestions.map((suggestion) => (
              <div key={suggestion} className="flex gap-2 rounded-xl bg-emerald-50 p-3 text-slate-700 ring-1 ring-emerald-100">
                <Lightbulb className="mt-0.5 h-4 w-4 text-emerald-700" />
                <p>{suggestion}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 rounded-xl bg-orange-50 p-3 text-sm text-orange-800 ring-1 ring-orange-100">
            <div className="mb-1 flex items-center gap-2 font-semibold">
              <ShieldCheck className="h-4 w-4" />
              Risk Note
            </div>
            Rainfall forecast in Bengaluru may increase delivery demand by ~6%.
          </div>
        </section>
      </section>

      <ChartCard title="Tomorrow Order Recommendations" subtitle="Adjust procurement based on forecasted demand.">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={orderPlan}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="item" />
            <YAxis unit="kg" />
            <Tooltip />
            <Legend />
            <Bar dataKey="currentKg" fill="#f97316" radius={[6, 6, 0, 0]} />
            <Bar dataKey="recommendedKg" fill="#16a34a" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <div className="card-surface flex items-center gap-3 p-4 text-sm text-slate-700">
        <PackageCheck className="h-5 w-5 text-emerald-700" />
        Implementing recommended ordering is projected to reduce next-day waste by <span className="font-semibold">11.2%</span>.
      </div>
    </div>
  );
}

export default PredictionsPage;
