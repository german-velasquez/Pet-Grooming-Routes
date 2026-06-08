import { Search, UserPlus } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';

export function CRMClients() {
  const { clients, pets, appointments } = useData();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.toLowerCase();
    return clients.filter((client) => [client.name, client.email, client.phone, client.zip, client.leadSource, client.status].join(' ').toLowerCase().includes(term));
  }, [clients, query]);

  return (
    <div>
      <PageHeader title="CRM clients" eyebrow="Commercial database">
        <button className="btn-secondary" type="button"><UserPlus className="mr-2" size={16} /> Mock add client</button>
      </PageHeader>

      <section className="card p-5">
        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input className="input pl-10" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, phone, ZIP, source or status..." />
        </label>
      </section>

      <section className="mt-6 grid gap-4 lg:grid-cols-2">
        {filtered.map((client) => {
          const clientPets = pets.filter((pet) => pet.clientId === client.id);
          const clientAppointments = appointments.filter((appointment) => appointment.clientId === client.id);
          return (
            <Link key={client.id} to={`/crm/${client.id}`} className="card block p-5 transition hover:-translate-y-0.5 hover:border-slate-400">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{client.name}</h2>
                  <p className="text-sm text-slate-500">{client.phone} · {client.email}</p>
                  <p className="mt-1 text-sm text-slate-500">{client.city}, {client.state} {client.zip}</p>
                </div>
                <StatusBadge value={client.status} />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xl font-bold">{clientPets.length}</p><p className="text-xs text-slate-500">Pets</p></div>
                <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xl font-bold">{clientAppointments.length}</p><p className="text-xs text-slate-500">Bookings</p></div>
                <div className="rounded-2xl bg-slate-50 p-3"><p className="text-xl font-bold">{client.tags.length}</p><p className="text-xs text-slate-500">Tags</p></div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {client.tags.map((tag) => <span key={tag} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700">{tag}</span>)}
              </div>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
