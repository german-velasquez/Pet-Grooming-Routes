import { ArrowLeft, Dog, Mail, MapPin, Phone } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { formatCurrency, formatDate, getPetNames, getServiceNames } from '../utils/businessRules';

export function ClientProfile() {
  const { id } = useParams();
  const { clients, pets, appointments, services, units } = useData();
  const client = clients.find((item) => item.id === id);

  if (!client) {
    return (
      <div>
        <Link className="btn-secondary" to="/crm"><ArrowLeft className="mr-2" size={16} /> Back to CRM</Link>
        <div className="card mt-6 p-8 text-center text-slate-500">Client not found.</div>
      </div>
    );
  }

  const clientPets = pets.filter((pet) => pet.clientId === client.id);
  const clientAppointments = appointments.filter((appointment) => appointment.clientId === client.id);
  const paidRevenue = clientAppointments.filter((appointment) => appointment.paymentStatus === 'Paid').reduce((sum, appointment) => sum + appointment.price, 0);

  return (
    <div>
      <PageHeader title={client.name} eyebrow="Client profile">
        <Link className="btn-secondary" to="/crm"><ArrowLeft className="mr-2" size={16} /> Back to CRM</Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="card p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-950">Contact record</h2>
              <p className="text-sm text-slate-500">Lead source: {client.leadSource}</p>
            </div>
            <StatusBadge value={client.status} />
          </div>
          <div className="mt-5 space-y-4 text-sm">
            <p className="flex gap-3"><Phone className="text-slate-400" size={18} /> {client.phone}</p>
            <p className="flex gap-3"><Mail className="text-slate-400" size={18} /> {client.email}</p>
            <p className="flex gap-3"><MapPin className="text-slate-400" size={18} /> {client.address}, {client.city}, {client.state} {client.zip}</p>
          </div>
          <div className="mt-5 rounded-2xl bg-slate-50 p-4">
            <p className="label">Notes</p>
            <p className="text-sm text-slate-600">{client.notes}</p>
          </div>
          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xl font-bold">{clientPets.length}</p><p className="text-xs text-slate-500">Pets</p></div>
            <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xl font-bold">{clientAppointments.length}</p><p className="text-xs text-slate-500">Bookings</p></div>
            <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xl font-bold">{formatCurrency(paidRevenue)}</p><p className="text-xs text-slate-500">Paid</p></div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="card p-5">
            <h2 className="text-lg font-bold text-slate-950">Pets</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {clientPets.map((pet) => (
                <Link key={pet.id} to={`/pets/${pet.id}`} className="rounded-2xl border border-slate-200 p-4 transition hover:border-slate-400">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-slate-100 p-3 text-slate-700"><Dog size={20} /></div>
                    <div>
                      <p className="font-bold text-slate-950">{pet.name}</p>
                      <p className="text-sm text-slate-500">{pet.breed} · {pet.size} · {pet.age} yrs</p>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-500">{pet.medicalNotes}</p>
                </Link>
              ))}
            </div>
          </div>

          <div className="card overflow-hidden">
            <div className="border-b border-slate-200 p-5">
              <h2 className="text-lg font-bold text-slate-950">Appointment history</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-sm">
                <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
                  <tr><th className="px-5 py-3">Date</th><th className="px-5 py-3">Pets</th><th className="px-5 py-3">Services</th><th className="px-5 py-3">Unit</th><th className="px-5 py-3">Status</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {clientAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                      <td className="px-5 py-4 font-semibold">{formatDate(appointment.date)}<br /><span className="text-slate-500">{appointment.startTime}</span></td>
                      <td className="px-5 py-4 text-slate-600">{getPetNames(appointment.petIds, pets)}</td>
                      <td className="px-5 py-4 text-slate-600">{getServiceNames(appointment.serviceIds, services)}</td>
                      <td className="px-5 py-4 text-slate-600">{units.find((unit) => unit.id === appointment.unitId)?.name}</td>
                      <td className="px-5 py-4"><StatusBadge value={appointment.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
