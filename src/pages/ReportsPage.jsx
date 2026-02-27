import { useState } from 'react';
import { Download, FileBarChart2, Target } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import { formatINR } from '../utils/formatters';

const reportCards = [
  { title: 'Financial Impact Report', value: formatINR(284000), note: 'Total monthly waste-linked loss' },
  { title: 'Waste Reduction Metrics', value: '14.6%', note: 'Average reduction in last 90 days' },
  { title: 'Recovered Margin', value: formatINR(128500), note: 'Estimated margin protected' },
];

function ReportsPage() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = () => {
    const content = [
      'WasteWise AI Monthly Report',
      'Restaurant: Ananta\'s Kitchen & Bar',
      'Financial Impact: ₹2,84,000',
      'Waste Reduction: 14.6%',
      'Recovered Margin: ₹1,28,500',
    ].join('\n');

    const blob = new Blob([content], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'wastewise-monthly-report.pdf';
    link.click();
    URL.revokeObjectURL(url);
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        subtitle="Download monthly impact reports and track sustainability progress."
        action={
          <button onClick={handleDownload} className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
            <Download className="h-4 w-4" />
            Download Monthly PDF
          </button>
        }
      />

      {downloaded ? <p className="text-sm font-medium text-emerald-700">Report download started.</p> : null}

      <section className="grid gap-4 md:grid-cols-3">
        {reportCards.map((card) => (
          <article key={card.title} className="card-surface p-5">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <FileBarChart2 className="h-5 w-5" />
            </div>
            <p className="text-sm text-slate-500">{card.title}</p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{card.value}</p>
            <p className="mt-1 text-xs text-slate-500">{card.note}</p>
          </article>
        ))}
      </section>

      <section className="card-surface p-6">
        <div className="mb-3 flex items-center gap-2">
          <Target className="h-5 w-5 text-orange-600" />
          <h3 className="font-semibold text-slate-900">Waste Reduction Metrics</h3>
        </div>
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span>Prediction Model Accuracy</span>
            <span className="font-semibold">88%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200"><div className="h-full w-[88%] rounded-full bg-emerald-500" /></div>
          <div className="flex items-center justify-between">
            <span>Waste Forecast Adoption</span>
            <span className="font-semibold">76%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200"><div className="h-full w-[76%] rounded-full bg-orange-500" /></div>
          <div className="flex items-center justify-between">
            <span>Branch Compliance</span>
            <span className="font-semibold">92%</span>
          </div>
          <div className="h-2 rounded-full bg-slate-200"><div className="h-full w-[92%] rounded-full bg-lime-500" /></div>
        </div>
      </section>
    </div>
  );
}

export default ReportsPage;
