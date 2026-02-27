import { useState } from 'react';
import PageHeader from '../components/common/PageHeader';

function SettingsPage() {
  const [name, setName] = useState('Asha Nair');
  const [email, setEmail] = useState('asha@wastewise.ai');
  const [org, setOrg] = useState("Ananta's Kitchen & Bar");
  const [saved, setSaved] = useState(false);

  const onSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage account, alerts, and platform preferences." />

      {saved ? <p className="text-sm font-medium text-emerald-700">Settings saved successfully.</p> : null}

      <section className="grid gap-4 xl:grid-cols-2">
        <article className="card-surface p-5">
          <h3 className="text-base font-semibold text-slate-900">Notification Preferences</h3>
          <div className="mt-4 space-y-3 text-sm text-slate-700">
            {['Daily prediction summary', 'High waste anomaly alerts', 'Weekly financial report'].map((label) => (
              <label key={label} className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 ring-1 ring-slate-200">
                {label}
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-emerald-600" />
              </label>
            ))}
          </div>
        </article>

        <article className="card-surface p-5">
          <h3 className="text-base font-semibold text-slate-900">Profile</h3>
          <div className="mt-4 space-y-3">
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2" value={name} onChange={(e) => setName(e.target.value)} />
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2" value={email} onChange={(e) => setEmail(e.target.value)} />
            <input className="w-full rounded-lg border border-slate-300 px-3 py-2" value={org} onChange={(e) => setOrg(e.target.value)} />
            <button onClick={onSave} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Save Changes</button>
          </div>
        </article>
      </section>
    </div>
  );
}

export default SettingsPage;
