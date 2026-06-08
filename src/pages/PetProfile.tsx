import { ArrowLeft, CalendarDays, HeartPulse } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { formatCurrency, formatDate, getClientName, getServiceNames } from '../utils/businessRules';

export function PetProfile() {
  const { id } = useParams();
  const { pets, clients, appointments, services, units } = useData();
  const pet = pets.find((item) => item.id === id);

  if (!pet) {
    return (
      <div>
        <Link className="btn-secondary" to="/crm"><ArrowLeft className="mr-2" size={16} /> Back to CRM</Link>
        <div className="card mt-6 p-8 text-center text-slate-500">Pet not found.</div>
      </div>
    );
  }

  const petAppointments = appointments.filter((appointment) => appointment.petIds.includes(pet.id));
  const owner = clients.find((client) => client.id === pet.clientId);

  return (
    <div>
      <PageHeader title={pet.name} eyebrow="Pet profile">
        <Link className="btn-secondary" to={owner ? `/crm/${owner.id}` : '/crm'}><ArrowLeft className="mr-2" size={16} /> Back to owner</Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="card p-5">
          <h2 className="text-xl font-bold text-slate-950">Pet information</h2>
          <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
            <div><p className="label">Owner</p><p className="font-bold">{getClientName(pet.clientId, clients)}</p></div>
            <div><p className="label">Breed</p><p className="font-bold">{pet.breed}</p></div>
            <div><p className="label">Size</p><p className="font-bold">{pet.size}</p></div>
            <div><p className="label">Birthday</p><p className="font-bold">{formatDate(pet.birthday)} · {pet.age} yrs</p></div>
            <div><p className="label">Temperament</p><p className="font-bold">{pet.temperament}</p></div>
            <div><p className="label">Preferred groomer</p><p className="font-bold">{pet.preferredGroomer ?? 'No preference'}</p></div>
          </div>
          <div className="mt-5 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
            <div className="flex gap-3">
              <HeartPulse className="shrink-0" size={20} />
              <div>
                <p className="font-bold">Medical / handling notes</p>
                <p className="mt-1 text-sm">{pet.medicalNotes}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="card overflow-hidden">
          <div className="border-b border-slate-200 p-5">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-950"><CalendarDays size={20} /> Service history</h2>
          </div>
          <div className="divide-y divide-slate-100">
            {petAppointments.map((appointment) => (
              <div key={appointment.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-950">{formatDate(appointment.date)} · {appointment.startTime}</p>
                    <p className="text-sm text-slate-500">{getServiceNames(appointment.serviceIds, services)}</p>
                    <p className="text-sm text-slate-500">{units.find((unit) => unit.id === appointment.unitId)?.name}</p>
                  </div>
                  <StatusBadge value={appointment.status} />
                </div>
                <div className="mt-3 rounded-2xl bg-slate-50 p-3 text-sm text-slate-600">
                  Price: {formatCurrency(appointment.price)} · Payment: {appointment.paymentStatus} · Notes: {appointment.notes}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
