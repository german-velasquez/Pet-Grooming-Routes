import { CalendarCheck, DollarSign, Dog, MapPinned } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { KpiCard } from '../components/KpiCard';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { formatCurrency, formatDate, getClientName, getPetNames, unitDailyLoad } from '../utils/businessRules';

export function Dashboard() {
  const { appointments, clients, pets, units } = useData();
  const scheduled = appointments.filter((appointment) => appointment.status === 'Scheduled');
  const completed = appointments.filter((appointment) => appointment.status === 'Completed');
  const revenue = appointments.filter((appointment) => appointment.paymentStatus === 'Paid').reduce((sum, appointment) => sum + appointment.price, 0);
  const today = '2026-06-08';
  const upcoming = appointments.filter((appointment) => ['Scheduled', 'In Progress'].includes(appointment.status)).slice(0, 6);

  const chartData = units.map((unit) => ({
    name: unit.name.replace('PetRoute ', '').replace(' - ', '\n'),
    scheduledMinutes: Math.round(unitDailyLoad(unit.id, today, appointments)),
    capacityMinutes: unit.dailyCapacityHours * 60
  }));

  return (
    <div>
      <PageHeader title="Operations dashboard" eyebrow="PetRoute CRM" />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Scheduled appointments" value={scheduled.length} helper="Active bookings in the demo dataset" icon={CalendarCheck} />
        <KpiCard label="Paid revenue" value={formatCurrency(revenue)} helper="From completed paid services" icon={DollarSign} />
        <KpiCard label="Active clients" value={clients.filter((client) => client.status !== 'Inactive').length} helper="CRM records with active status" icon={Dog} />
        <KpiCard label="Active units" value={units.filter((unit) => unit.status === 'Active').length} helper="Vans and fixed locations available" icon={MapPinned} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="card p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-950">Daily capacity by unit</h2>
              <p className="text-sm text-slate-500">Demo date: {formatDate(today)}. Includes service time plus travel buffer.</p>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="scheduledMinutes" name="Scheduled minutes" />
                <Bar dataKey="capacityMinutes" name="Capacity minutes" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="text-lg font-bold text-slate-950">Upcoming route work</h2>
          <p className="text-sm text-slate-500">Next appointments across all units.</p>
          <div className="mt-4 space-y-3">
            {upcoming.map((appointment) => (
              <div key={appointment.id} className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-950">{getClientName(appointment.clientId, clients)}</p>
                    <p className="text-sm text-slate-500">{getPetNames(appointment.petIds, pets)} · {formatDate(appointment.date)} · {appointment.startTime}</p>
                  </div>
                  <StatusBadge value={appointment.status} />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500">Completed appointments in dataset: {completed.length}</p>
        </section>
      </div>
    </div>
  );
}
