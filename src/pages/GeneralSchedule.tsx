import { CalendarPlus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { formatCurrency, formatDate, getClientName, getPetNames, getServiceNames } from '../utils/businessRules';

export function GeneralSchedule() {
  const { appointments, clients, pets, services, units } = useData();
  const [date, setDate] = useState('');
  const [status, setStatus] = useState('All');
  const [unit, setUnit] = useState('All');

  const filtered = useMemo(() => {
    return appointments
      .filter((appointment) => (date ? appointment.date === date : true))
      .filter((appointment) => (status === 'All' ? true : appointment.status === status))
      .filter((appointment) => (unit === 'All' ? true : appointment.unitId === unit))
      .sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
  }, [appointments, date, status, unit]);

  return (
    <div>
      <PageHeader title="General schedule" eyebrow="Dispatch control">
        <Link className="btn-primary" to="/appointments/new"><CalendarPlus className="mr-2" size={16} /> New appointment</Link>
      </PageHeader>

      <section className="card p-5">
        <div className="grid gap-4 md:grid-cols-3">
          <label>
            <span className="label">Date</span>
            <input className="input" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label>
            <span className="label">Status</span>
            <select className="input" value={status} onChange={(event) => setStatus(event.target.value)}>
              {['All', 'Scheduled', 'In Progress', 'Completed', 'Changed', 'Cancelled'].map((item) => <option key={item}>{item}</option>)}
            </select>
          </label>
          <label>
            <span className="label">Unit</span>
            <select className="input" value={unit} onChange={(event) => setUnit(event.target.value)}>
              <option value="All">All units</option>
              {units.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
            </select>
          </label>
        </div>
      </section>

      <section className="card mt-6 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-3">Date / Time</th>
                <th className="px-5 py-3">Client / Pets</th>
                <th className="px-5 py-3">Services</th>
                <th className="px-5 py-3">Unit</th>
                <th className="px-5 py-3">ZIP</th>
                <th className="px-5 py-3">Payment</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {filtered.map((appointment) => (
                <tr key={appointment.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-semibold text-slate-950">{formatDate(appointment.date)}<br /><span className="text-slate-500">{appointment.startTime}–{appointment.endTime}</span></td>
                  <td className="px-5 py-4"><span className="font-semibold text-slate-900">{getClientName(appointment.clientId, clients)}</span><br /><span className="text-slate-500">{getPetNames(appointment.petIds, pets)}</span></td>
                  <td className="px-5 py-4 text-slate-600">{getServiceNames(appointment.serviceIds, services)}</td>
                  <td className="px-5 py-4 text-slate-600">{units.find((item) => item.id === appointment.unitId)?.name}</td>
                  <td className="px-5 py-4 font-mono text-slate-600">{appointment.zip}</td>
                  <td className="px-5 py-4"><span className="font-semibold">{formatCurrency(appointment.price)}</span><br /><StatusBadge value={appointment.paymentStatus} /></td>
                  <td className="px-5 py-4"><StatusBadge value={appointment.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
