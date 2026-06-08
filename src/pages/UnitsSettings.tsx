import { Plus, Save } from 'lucide-react';
import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { UnitStatus } from '../types';
import { nextId } from '../utils/businessRules';

export function UnitsSettings() {
  const { units, setUnits } = useData();
  const [draftZips, setDraftZips] = useState<Record<string, string>>(() => Object.fromEntries(units.map((unit) => [unit.id, unit.coverageZips.join(', ')])));

  function updateStatus(id: string, status: UnitStatus) {
    setUnits((current) => current.map((unit) => unit.id === id ? { ...unit, status } : unit));
  }

  function saveZips(id: string) {
    setUnits((current) => current.map((unit) => {
      if (unit.id !== id) return unit;
      const coverageZips = (draftZips[id] ?? '').split(',').map((zip) => zip.trim()).filter(Boolean);
      return { ...unit, coverageZips };
    }));
  }

  function addDemoUnit() {
    const id = nextId('u');
    setUnits((current) => [
      ...current,
      {
        id,
        name: `Van ${current.length + 1} - Demo Route`,
        type: 'Van',
        technician: 'New technician',
        status: 'Active',
        baseAddress: '120 Grooming Hub Dr',
        city: 'Orlando',
        state: 'FL',
        coverageZips: ['32801'],
        dailyCapacityHours: 8,
        notes: 'New demo unit created from settings.'
      }
    ]);
    setDraftZips((current) => ({ ...current, [id]: '32801' }));
  }

  return (
    <div>
      <PageHeader title="Units settings" eyebrow="Vans, fixed locations and ZIP coverage">
        <button className="btn-primary" onClick={addDemoUnit} type="button"><Plus className="mr-2" size={16} /> Add demo unit</button>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        {units.map((unit) => (
          <section key={unit.id} className="card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-950">{unit.name}</h2>
                <p className="text-sm text-slate-500">{unit.type} · {unit.technician}</p>
              </div>
              <StatusBadge value={unit.status} />
            </div>

            <div className="mt-5 grid gap-4">
              <label>
                <span className="label">Operational status</span>
                <select className="input" value={unit.status} onChange={(event) => updateStatus(unit.id, event.target.value as UnitStatus)}>
                  <option>Active</option>
                  <option>Inactive</option>
                  <option>Maintenance</option>
                </select>
              </label>
              <label>
                <span className="label">Daily capacity hours</span>
                <input className="input" value={`${unit.dailyCapacityHours} hours`} readOnly />
              </label>
              <label>
                <span className="label">Coverage ZIPs</span>
                <textarea className="input min-h-28" value={draftZips[unit.id] ?? unit.coverageZips.join(', ')} onChange={(event) => setDraftZips((current) => ({ ...current, [unit.id]: event.target.value }))} />
              </label>
              <button className="btn-secondary" onClick={() => saveZips(unit.id)} type="button"><Save className="mr-2" size={16} /> Save ZIP coverage</button>
            </div>

            <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Operational notes</p>
              <p className="mt-1">{unit.notes}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
