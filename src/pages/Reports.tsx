import { BarChart3, DollarSign, Route, TrendingUp } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { KpiCard } from '../components/KpiCard';
import { PageHeader } from '../components/PageHeader';
import { useData } from '../context/DataContext';
import { appointmentCountByStatus, formatCurrency, getServiceNames, unitDailyLoad } from '../utils/businessRules';

export function Reports() {
  const { appointments, services, units } = useData();
  const paid = appointments.filter((appointment) => appointment.paymentStatus === 'Paid');
  const scheduled = appointments.filter((appointment) => appointment.status === 'Scheduled');
  const revenue = paid.reduce((sum, appointment) => sum + appointment.price, 0);
  const averageTicket = paid.length ? Math.round(revenue / paid.length) : 0;

  const statusCounts = appointmentCountByStatus(appointments);
  const statusData = Object.entries(statusCounts).map(([name, value]) => ({ name, value }));

  const serviceRevenue = services.map((service) => {
    const serviceAppointments = appointments.filter((appointment) => appointment.serviceIds.includes(service.id));
    const value = serviceAppointments.reduce((sum, appointment) => sum + appointment.price / Math.max(appointment.serviceIds.length, 1), 0);
    return { name: service.name, revenue: Math.round(value) };
  });

  const utilization = units.map((unit) => ({
    name: unit.name.replace('PetRoute ', '').replace(' - ', '\n'),
    minutes: Math.round(unitDailyLoad(unit.id, '2026-06-08', appointments)),
    capacity: unit.dailyCapacityHours * 60
  }));

  return (
    <div>
      <PageHeader title="Reports" eyebrow="Executive visibility" />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <KpiCard label="Paid revenue" value={formatCurrency(revenue)} helper="Paid appointments in demo data" icon={DollarSign} />
        <KpiCard label="Average paid ticket" value={formatCurrency(averageTicket)} helper="Revenue divided by paid bookings" icon={TrendingUp} />
        <KpiCard label="Scheduled bookings" value={scheduled.length} helper="Future route work to manage" icon={Route} />
        <KpiCard label="Total records" value={appointments.length} helper="Appointments in localStorage" icon={BarChart3} />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className="card p-5">
          <h2 className="text-lg font-bold text-slate-950">Revenue attribution by service</h2>
          <p className="text-sm text-slate-500">Simulated allocation when appointments include multiple services.</p>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={serviceRevenue} margin={{ top: 10, right: 10, left: 0, bottom: 60 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" angle={-25} textAnchor="end" interval={0} tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(Number(value))} />
                <Bar dataKey="revenue" name="Revenue" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card p-5">
          <h2 className="text-lg font-bold text-slate-950">Appointment status mix</h2>
          <p className="text-sm text-slate-500">Operational pipeline status.</p>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={105} label>
                  {statusData.map((entry) => <Cell key={entry.name} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card p-5 xl:col-span-2">
          <h2 className="text-lg font-bold text-slate-950">Unit utilization snapshot</h2>
          <p className="text-sm text-slate-500">Demo day 2026-06-08. Shows route load against daily capacity.</p>
          <div className="mt-4 h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={utilization} margin={{ top: 10, right: 10, left: 0, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="minutes" name="Scheduled minutes" />
                <Bar dataKey="capacity" name="Capacity minutes" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="card p-5 xl:col-span-2">
          <h2 className="text-lg font-bold text-slate-950">Operational observations</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4"><p className="font-bold text-slate-950">Teeth cleaning attach rate</p><p className="mt-2 text-sm text-slate-500">{appointments.filter((appointment) => getServiceNames(appointment.serviceIds, services).includes('Teeth Cleaning')).length} appointments include the dental add-on.</p></div>
            <div className="rounded-2xl bg-slate-50 p-4"><p className="font-bold text-slate-950">Mobile vs fixed</p><p className="mt-2 text-sm text-slate-500">Vans and fixed locations can be managed simultaneously from the same schedule.</p></div>
            <div className="rounded-2xl bg-slate-50 p-4"><p className="font-bold text-slate-950">CRM opportunity</p><p className="mt-2 text-sm text-slate-500">Lead source and client tags support future marketing automation and reminders.</p></div>
          </div>
        </section>
      </div>
    </div>
  );
}
