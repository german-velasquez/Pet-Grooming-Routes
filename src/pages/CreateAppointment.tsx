import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { Appointment } from '../types';
import { addMinutesToTime, calculateQuote, findUnitsByZip, formatCurrency, getPetNames, nextId, unitDailyLoad } from '../utils/businessRules';

const steps = ['Client', 'Pets', 'Services', 'Unit & time', 'Confirm'];

export function CreateAppointment() {
  const navigate = useNavigate();
  const { clients, pets, services, units, appointments, settings, setAppointments } = useData();
  const [step, setStep] = useState(0);
  const [clientId, setClientId] = useState(clients[0]?.id ?? '');
  const [petIds, setPetIds] = useState<string[]>([]);
  const [serviceIds, setServiceIds] = useState<string[]>(['s-4001']);
  const [date, setDate] = useState('2026-06-14');
  const [startTime, setStartTime] = useState('09:00');
  const [unitId, setUnitId] = useState('');
  const [zip, setZip] = useState(clients[0]?.zip ?? '');
  const [paymentMethod, setPaymentMethod] = useState('Payment link');
  const [notes, setNotes] = useState('');

  const selectedClient = clients.find((client) => client.id === clientId) ?? clients[0];
  const clientPets = pets.filter((pet) => pet.clientId === clientId);
  const selectedPets = pets.filter((pet) => petIds.includes(pet.id));
  const selectedServices = services.filter((service) => serviceIds.includes(service.id));
  const quote = useMemo(() => calculateQuote(selectedPets, selectedServices, settings), [selectedPets, selectedServices, settings]);
  const availableUnits = useMemo(() => findUnitsByZip(units, zip), [units, zip]);
  const selectedUnit = units.find((unit) => unit.id === unitId) ?? availableUnits[0];
  const travelBuffer = selectedUnit?.type === 'Van' ? settings.defaultTravelBufferMinutes : 0;
  const endTime = addMinutesToTime(startTime, quote.durationMinutes + travelBuffer);

  function togglePet(petId: string) {
    setPetIds((current) => current.includes(petId) ? current.filter((id) => id !== petId) : [...current, petId]);
  }

  function toggleService(serviceId: string) {
    setServiceIds((current) => current.includes(serviceId) ? current.filter((id) => id !== serviceId) : [...current, serviceId]);
  }

  function selectClient(id: string) {
    const client = clients.find((item) => item.id === id);
    setClientId(id);
    setPetIds([]);
    setZip(client?.zip ?? '');
    setUnitId('');
  }

  function canMoveNext() {
    if (step === 0) return Boolean(clientId);
    if (step === 1) return petIds.length > 0;
    if (step === 2) return serviceIds.length > 0;
    if (step === 3) return Boolean(unitId || availableUnits[0]) && Boolean(date) && Boolean(startTime);
    return true;
  }

  function confirmAppointment() {
    if (!selectedClient || !selectedUnit || !selectedPets.length || !selectedServices.length) return;
    const newAppointment: Appointment = {
      id: nextId('a'),
      clientId,
      petIds,
      unitId: selectedUnit.id,
      serviceIds,
      date,
      startTime,
      endTime,
      address: selectedClient.address,
      city: selectedClient.city,
      state: selectedClient.state,
      zip,
      status: 'Scheduled',
      price: quote.price,
      durationMinutes: quote.durationMinutes,
      travelBufferMinutes: travelBuffer,
      paymentStatus: paymentMethod === 'Card on file' ? 'Authorized' : 'Pending',
      paymentMethod,
      notes,
      createdAt: new Date().toISOString()
    };
    setAppointments((current) => [newAppointment, ...current]);
    navigate('/schedule');
  }

  return (
    <div>
      <PageHeader title="Create appointment" eyebrow="5-step booking wizard" />

      <section className="card p-5">
        <div className="grid gap-3 md:grid-cols-5">
          {steps.map((item, index) => (
            <div key={item} className={`rounded-2xl p-4 ${index === step ? 'bg-slate-900 text-white' : index < step ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
              <p className="text-xs font-bold uppercase tracking-wide">Step {index + 1}</p>
              <p className="mt-1 font-bold">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card mt-6 p-6">
        {step === 0 && (
          <div>
            <h2 className="text-xl font-bold text-slate-950">Select client</h2>
            <p className="text-sm text-slate-500">The mockup uses existing CRM records. Client information fills address and ZIP automatically.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {clients.map((client) => (
                <button key={client.id} type="button" onClick={() => selectClient(client.id)} className={`rounded-2xl border p-4 text-left transition ${client.id === clientId ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 hover:border-slate-400'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-bold">{client.name}</p>
                      <p className={client.id === clientId ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>{client.phone}</p>
                      <p className={client.id === clientId ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>{client.city}, {client.state} {client.zip}</p>
                    </div>
                    <StatusBadge value={client.status} />
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold text-slate-950">Choose pet or pets</h2>
            <p className="text-sm text-slate-500">Multi-pet discounts and duration calculations are simulated in real time.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {clientPets.map((pet) => (
                <button key={pet.id} type="button" onClick={() => togglePet(pet.id)} className={`rounded-2xl border p-4 text-left transition ${petIds.includes(pet.id) ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 hover:border-slate-400'}`}>
                  <p className="font-bold">{pet.name}</p>
                  <p className={petIds.includes(pet.id) ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>{pet.breed} · {pet.size} · {pet.age} yrs</p>
                  <p className={petIds.includes(pet.id) ? 'mt-3 text-sm text-slate-300' : 'mt-3 text-sm text-slate-500'}>{pet.medicalNotes}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-xl font-bold text-slate-950">Select services</h2>
            <p className="text-sm text-slate-500">Includes grooming, add-ons and teeth cleaning.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {services.filter((service) => service.active).map((service) => (
                <button key={service.id} type="button" onClick={() => toggleService(service.id)} className={`rounded-2xl border p-4 text-left transition ${serviceIds.includes(service.id) ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 hover:border-slate-400'}`}>
                  <p className="font-bold">{service.name}</p>
                  <p className={serviceIds.includes(service.id) ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>{service.category} · {service.baseDurationMinutes} base minutes</p>
                  <p className={serviceIds.includes(service.id) ? 'mt-3 text-sm text-slate-300' : 'mt-3 text-sm text-slate-500'}>Small {formatCurrency(service.priceBySize.Small)} · Medium {formatCurrency(service.priceBySize.Medium)} · Large {formatCurrency(service.priceBySize.Large)}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold text-slate-950">Assign unit and time</h2>
            <p className="text-sm text-slate-500">The ZIP code filters available vans or fixed locations. Travel buffer is added for vans.</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <label>
                <span className="label">Service ZIP</span>
                <input className="input" value={zip} onChange={(event) => { setZip(event.target.value); setUnitId(''); }} />
              </label>
              <label>
                <span className="label">Date</span>
                <input className="input" type="date" value={date} onChange={(event) => setDate(event.target.value)} />
              </label>
              <label>
                <span className="label">Start time</span>
                <input className="input" type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} />
              </label>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-3">
              {availableUnits.length ? availableUnits.map((unit) => {
                const load = unitDailyLoad(unit.id, date, appointments);
                const selected = (unitId || availableUnits[0]?.id) === unit.id;
                return (
                  <button key={unit.id} onClick={() => setUnitId(unit.id)} type="button" className={`rounded-2xl border p-4 text-left transition ${selected ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 hover:border-slate-400'}`}>
                    <p className="font-bold">{unit.name}</p>
                    <p className={selected ? 'text-sm text-slate-300' : 'text-sm text-slate-500'}>{unit.type} · {unit.technician}</p>
                    <p className={selected ? 'mt-3 text-sm text-slate-300' : 'mt-3 text-sm text-slate-500'}>{Math.round(load)} minutes already booked on this date.</p>
                  </button>
                );
              }) : (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800 lg:col-span-3">
                  No active unit covers ZIP {zip}. Add this ZIP in Units Settings or use a dispatcher exception.
                </div>
              )}
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h2 className="text-xl font-bold text-slate-950">Confirm booking</h2>
            <p className="text-sm text-slate-500">Review the calculated quote and create a demo appointment.</p>
            <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_0.8fr]">
              <div className="rounded-2xl border border-slate-200 p-5">
                <div className="grid gap-4 md:grid-cols-2">
                  <div><p className="label">Client</p><p className="font-bold">{selectedClient?.name}</p></div>
                  <div><p className="label">Pets</p><p className="font-bold">{getPetNames(petIds, pets)}</p></div>
                  <div><p className="label">Unit</p><p className="font-bold">{selectedUnit?.name}</p></div>
                  <div><p className="label">Window</p><p className="font-bold">{date} · {startTime}–{endTime}</p></div>
                  <div><p className="label">Service duration</p><p className="font-bold">{quote.durationMinutes} min + {travelBuffer} min travel</p></div>
                  <div><p className="label">Discount</p><p className="font-bold">{quote.discountPercent}% · {quote.discountReason}</p></div>
                </div>
                <label className="mt-5 block">
                  <span className="label">Internal notes</span>
                  <textarea className="input min-h-24" value={notes} onChange={(event) => setNotes(event.target.value)} placeholder="Special handling, medical notes, customer requests..." />
                </label>
              </div>
              <div className="rounded-2xl bg-slate-900 p-5 text-white">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">Quote</p>
                <p className="mt-3 text-5xl font-bold">{formatCurrency(quote.price)}</p>
                <p className="mt-2 text-sm text-slate-300">Calculated from selected services, pet sizes and multi-pet rules.</p>
                <label className="mt-6 block">
                  <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-300">Payment method</span>
                  <select className="input text-slate-950" value={paymentMethod} onChange={(event) => setPaymentMethod(event.target.value)}>
                    <option>Payment link</option>
                    <option>Card on file</option>
                    <option>POS</option>
                    <option>Cash</option>
                  </select>
                </label>
                <button className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-slate-950" onClick={confirmAppointment} type="button">
                  <CheckCircle2 className="mr-2" size={18} /> Confirm appointment
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-between border-t border-slate-200 pt-5">
          <button className="btn-secondary" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))} type="button">
            <ChevronLeft className="mr-2" size={16} /> Back
          </button>
          {step < steps.length - 1 ? (
            <button className="btn-primary" disabled={!canMoveNext()} onClick={() => setStep((current) => Math.min(steps.length - 1, current + 1))} type="button">
              Next <ChevronRight className="ml-2" size={16} />
            </button>
          ) : null}
        </div>
      </section>
    </div>
  );
}
