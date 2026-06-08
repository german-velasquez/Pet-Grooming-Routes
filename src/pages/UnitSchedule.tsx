import { useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { formatDate, getClientName, getPetNames, unitDailyLoad } from '../utils/businessRules';

export function UnitSchedule() {
  const { appointments, clients, pets, units } = useData();
  const [date, setDate] = useState('2026-06-08');

  return (
    <div>
      <PageHeader title="Unit schedule" eyebrow="Vans and fixed locations">
        <label className="w-56">
          <span className="label">Route date</span>
          <input className="input" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
      </PageHeader>

      <div className="grid gap-6 xl:grid-cols-3">
        {units.map((unit) => {
          const unitAppointments = appointments.filter((appointment) => appointment.unitId === unit.id && appointment.date === date);
          const loadMinutes = unitDailyLoad(unit.id, date, appointments);
          const capacityMinutes = unit.dailyCapacityHours * 60;
          const usage = Math.min(100, Math.round((loadMinutes / capacityMinutes) * 100));

          return (
            <section key={unit.id} className="card p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{unit.name}</h2>
                  <p className="text-sm text-slate-500">{unit.type} · {unit.technician}</p>
                </div>
                <StatusBadge value={unit.status} />
              </div>

              <div className="mt-4 rounded-2xl bg-slate-50 p-4">
                <div className="flex justify-between text-sm font-semibold text-slate-700">
                  <span>Capacity used</span>
                  <span>{usage}%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200">
                  <div className="h-2 rounded-full bg-slate-900" style={{ width: `${usage}%` }} />
                </div>
                <p className="mt-2 text-xs text-slate-500">{Math.round(loadMinutes)} of {capacityMinutes} minutes scheduled.</p>
              </div>

              <div className="mt-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Coverage ZIPs</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {unit.coverageZips.map((zip) => <span key={zip} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{zip}</span>)}
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {unitAppointments.length ? unitAppointments.map((appointment) => (
                  <div key={appointment.id} className="rounded-2xl border border-slate-200 p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-slate-950">{appointment.startTime}–{appointment.endTime}</p>
                        <p className="text-sm text-slate-500">{getClientName(appointment.clientId, clients)}</p>
                        <p className="text-sm text-slate-500">{getPetNames(appointment.petIds, pets)}</p>
                      </div>
                      <StatusBadge value={appointment.status} />
                    </div>
                  </div>
                )) : (
                  <div className="rounded-2xl border border-dashed border-slate-300 p-5 text-sm text-slate-500">No appointments on {formatDate(date)}.</div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
