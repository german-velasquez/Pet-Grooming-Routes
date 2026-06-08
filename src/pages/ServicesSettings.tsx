import { Save } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StatusBadge } from '../components/StatusBadge';
import { useData } from '../context/DataContext';
import { PetSize } from '../types';

const sizes: PetSize[] = ['Small', 'Medium', 'Large'];

export function ServicesSettings() {
  const { services, setServices, settings, setSettings } = useData();

  function updateServicePrice(serviceId: string, size: PetSize, value: number) {
    setServices((current) => current.map((service) => service.id === serviceId ? { ...service, priceBySize: { ...service.priceBySize, [size]: value } } : service));
  }

  function updateServiceDuration(serviceId: string, value: number) {
    setServices((current) => current.map((service) => service.id === serviceId ? { ...service, baseDurationMinutes: value } : service));
  }

  function toggleService(serviceId: string) {
    setServices((current) => current.map((service) => service.id === serviceId ? { ...service, active: !service.active } : service));
  }

  return (
    <div>
      <PageHeader title="Services settings" eyebrow="Pricing, timing and discounts" />

      <section className="card p-5">
        <h2 className="text-lg font-bold text-slate-950">Business rules</h2>
        <p className="text-sm text-slate-500">These values drive the booking quote in the 5-step wizard.</p>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          <label><span className="label">Second pet discount %</span><input className="input" type="number" value={settings.secondPetDiscountPercent} onChange={(event) => setSettings((current) => ({ ...current, secondPetDiscountPercent: Number(event.target.value) }))} /></label>
          <label><span className="label">3+ pet discount %</span><input className="input" type="number" value={settings.threePlusPetDiscountPercent} onChange={(event) => setSettings((current) => ({ ...current, threePlusPetDiscountPercent: Number(event.target.value) }))} /></label>
          <label><span className="label">Large + small combo %</span><input className="input" type="number" value={settings.largeSmallComboDiscountPercent} onChange={(event) => setSettings((current) => ({ ...current, largeSmallComboDiscountPercent: Number(event.target.value) }))} /></label>
          <label><span className="label">Travel buffer minutes</span><input className="input" type="number" value={settings.defaultTravelBufferMinutes} onChange={(event) => setSettings((current) => ({ ...current, defaultTravelBufferMinutes: Number(event.target.value) }))} /></label>
          <label><span className="label">Penalty hours</span><input className="input" type="number" value={settings.cancellationPenaltyHours} onChange={(event) => setSettings((current) => ({ ...current, cancellationPenaltyHours: Number(event.target.value) }))} /></label>
          <label><span className="label">Penalty amount USD</span><input className="input" type="number" value={settings.cancellationPenaltyAmount} onChange={(event) => setSettings((current) => ({ ...current, cancellationPenaltyAmount: Number(event.target.value) }))} /></label>
        </div>
      </section>

      <section className="card mt-6 overflow-hidden">
        <div className="border-b border-slate-200 p-5">
          <h2 className="text-lg font-bold text-slate-950">Service catalog</h2>
          <p className="text-sm text-slate-500">Editable demo catalog including teeth cleaning.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50 text-left text-xs font-bold uppercase tracking-wide text-slate-500">
              <tr><th className="px-5 py-3">Service</th><th className="px-5 py-3">Duration</th>{sizes.map((size) => <th key={size} className="px-5 py-3">{size} price</th>)}<th className="px-5 py-3">Status</th><th className="px-5 py-3">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-100 bg-white">
              {services.map((service) => (
                <tr key={service.id}>
                  <td className="px-5 py-4"><p className="font-bold text-slate-950">{service.name}</p><p className="text-slate-500">{service.category}</p></td>
                  <td className="px-5 py-4"><input className="input w-28" type="number" value={service.baseDurationMinutes} onChange={(event) => updateServiceDuration(service.id, Number(event.target.value))} /></td>
                  {sizes.map((size) => <td key={size} className="px-5 py-4"><input className="input w-28" type="number" value={service.priceBySize[size]} onChange={(event) => updateServicePrice(service.id, size, Number(event.target.value))} /></td>)}
                  <td className="px-5 py-4"><StatusBadge value={service.active ? 'Active' : 'Inactive'} /></td>
                  <td className="px-5 py-4"><button className="btn-secondary" onClick={() => toggleService(service.id)} type="button"><Save className="mr-2" size={16} /> Toggle</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
