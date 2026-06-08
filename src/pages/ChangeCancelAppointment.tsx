import { AlertTriangle, Save } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { AppointmentStatus } from '../types';
import { formatCurrency, formatDate, getClientName, getPetNames, isPenaltyWindow } from '../utils/businessRules';

export function ChangeCancelAppointment() {
  const { appointments, setAppointments, clients, pets, settings } = useData();
  const editableAppointments = useMemo(() => appointments.filter((appointment) => appointment.status !== 'Completed'), [appointments]);
  const [appointmentId, setAppointmentId] = useState(editableAppointments[0]?.id ?? '');
  const selected = appointments.find((appointment) => appointment.id === appointmentId);
  const [status, setStatus] = useState<AppointmentStatus>('Changed');
  const [newDate, setNewDate] = useState(selected?.date ?? '');
  const [newTime, setNewTime] = useState(selected?.startTime ?? '');
  const [note, setNote] = useState('');

  function syncSelected(id: string) {
    const appointment = appointments.find((item) => item.id === id);
    setAppointmentId(id);
    setNewDate(appointment?.date ?? '');
    setNewTime(appointment?.startTime ?? '');
  }

  function saveChange() {
    if (!selected) return;
    setAppointments((current) => current.map((appointment) => {
      if (appointment.id !== selected.id) return appointment;
      return {
        ...appointment,
        status,
        date: status === 'Changed' ? newDate : appointment.date,
        startTime: status === 'Changed' ? newTime : appointment.startTime,
        notes: `${appointment.notes}${note ? `\nChange note: ${note}` : ''}${isPenaltyWindow(appointment, settings) ? `\nPenalty applied: ${formatCurrency(settings.cancellationPenaltyAmount)}` : ''}`
      };
    }));
  }

  const penalty = selected ? isPenaltyWindow(selected, settings) : false;

  return (
    <div>
      <PageHeader title="Change or cancel appointment" eyebrow="Customer care flow" />

      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <section className="card p-5">
          <h2 className="text-lg font-bold text-slate-950">Select appointment</h2>
          <div className="mt-4 space-y-3">
            {editableAppointments.map((appointment) => (
              <button key={appointment.id} type="button" onClick={() => syncSelected(appointment.id)} className={`w-full rounded-2xl border p-4 text-left transition ${appointmentId === appointment.id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 hover:border-slate-400'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold">{getClientName(appointment.clientId, clients)}</p>
                    <p className={appointmentId === appointment.id ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>{formatDate(appointment.date)} · {appointment.startTime}</p>
                    <p className={appointmentId === appointment.id ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>{getPetNames(appointment.petIds, pets)}</p>
                  </div>
                  <StatusBadge value={appointment.status} />
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="card p-5">
          {selected ? (
            <>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold text-slate-950">{getClientName(selected.clientId, clients)}</h2>
                  <p className="text-sm text-slate-500">{selected.address}, {selected.city}, {selected.state} {selected.zip}</p>
                </div>
                <StatusBadge value={selected.status} />
              </div>

              {penalty ? (
                <div className="mt-5 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
                  <AlertTriangle className="shrink-0" size={20} />
                  <div>
                    <p className="font-bold">Penalty window active</p>
                    <p className="text-sm">This appointment is within {settings.cancellationPenaltyHours} hours. Demo rule applies a {formatCurrency(settings.cancellationPenaltyAmount)} change/cancel penalty.</p>
                  </div>
                </div>
              ) : null}

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <label>
                  <span className="label">Action</span>
                  <select className="input" value={status} onChange={(event) => setStatus(event.target.value as AppointmentStatus)}>
                    <option value="Changed">Change appointment</option>
                    <option value="Cancelled">Cancel appointment</option>
                  </select>
                </label>
                <label>
                  <span className="label">Current price</span>
                  <input className="input" value={formatCurrency(selected.price)} readOnly />
                </label>
                <label>
                  <span className="label">New date</span>
                  <input className="input" type="date" disabled={status !== 'Changed'} value={newDate} onChange={(event) => setNewDate(event.target.value)} />
                </label>
                <label>
                  <span className="label">New start time</span>
                  <input className="input" type="time" disabled={status !== 'Changed'} value={newTime} onChange={(event) => setNewTime(event.target.value)} />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="label">Reason / internal note</span>
                <textarea className="input min-h-28" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Customer requested new date, van unavailable, illness, weather, etc." />
              </label>

              <button className="btn-primary mt-5" onClick={saveChange} type="button"><Save className="mr-2" size={16} /> Save demo change</button>
            </>
          ) : <p className="text-sm text-slate-500">No appointment selected.</p>}
        </section>
      </div>
    </div>
  );
}
