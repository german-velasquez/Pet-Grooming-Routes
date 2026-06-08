import { Appointment, AppointmentQuote, Pet, PetSize, Service, Settings, Unit } from '../types';

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}

export function formatDate(value: string): string {
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(year, month - 1, day));
}

export function toDateTime(date: string, time: string): Date {
  return new Date(`${date}T${time}:00`);
}

export function addMinutesToTime(time: string, minutes: number): string {
  const [hour, minute] = time.split(':').map(Number);
  const total = hour * 60 + minute + minutes;
  const nextHour = Math.floor(total / 60) % 24;
  const nextMinute = total % 60;
  return `${String(nextHour).padStart(2, '0')}:${String(nextMinute).padStart(2, '0')}`;
}

export function dogTimeMultiplier(size: PetSize, settings: Settings): number {
  if (size === 'Small') return settings.smallDogTimeMultiplier;
  if (size === 'Large') return settings.largeDogTimeMultiplier;
  return settings.mediumDogTimeMultiplier;
}

export function calculateQuote(pets: Pet[], services: Service[], settings: Settings): AppointmentQuote {
  if (!pets.length || !services.length) {
    return { durationMinutes: 0, price: 0, discountPercent: 0, discountReason: 'No services selected' };
  }

  const serviceMinutes = pets.reduce((sum, pet) => {
    const petServiceMinutes = services.reduce((serviceSum, service) => serviceSum + service.baseDurationMinutes * dogTimeMultiplier(pet.size, settings), 0);
    return sum + petServiceMinutes;
  }, 0);

  const safetyBuffer = pets.length > 1 ? 10 * (pets.length - 1) : 0;
  const priceBeforeDiscount = pets.reduce((sum, pet) => {
    const petServicesPrice = services.reduce((serviceSum, service) => serviceSum + service.priceBySize[pet.size], 0);
    return sum + petServicesPrice;
  }, 0);

  const sizes = pets.map((pet) => pet.size);
  let discountPercent = 0;
  let discountReason = 'Standard pricing';

  if (pets.length >= 3) {
    discountPercent = settings.threePlusPetDiscountPercent;
    discountReason = '3+ pet household discount';
  } else if (pets.length === 2) {
    discountPercent = settings.secondPetDiscountPercent;
    discountReason = 'Second pet discount';
  }

  if (pets.length === 2 && sizes.includes('Large') && sizes.includes('Small')) {
    discountPercent = Math.max(discountPercent, settings.largeSmallComboDiscountPercent);
    discountReason = 'Large + small pet combination discount';
  }

  const price = Math.round(priceBeforeDiscount * (1 - discountPercent / 100));
  const durationMinutes = Math.round(serviceMinutes + safetyBuffer);
  return { durationMinutes, price, discountPercent, discountReason };
}

export function getClientName(clientId: string, clients: { id: string; name: string }[]): string {
  return clients.find((client) => client.id === clientId)?.name ?? 'Unknown client';
}

export function getPetNames(petIds: string[], pets: Pet[]): string {
  return petIds.map((petId) => pets.find((pet) => pet.id === petId)?.name ?? 'Unknown pet').join(', ');
}

export function getServiceNames(serviceIds: string[], services: Service[]): string {
  return serviceIds.map((serviceId) => services.find((service) => service.id === serviceId)?.name ?? 'Unknown service').join(', ');
}

export function findUnitsByZip(units: Unit[], zip: string): Unit[] {
  return units.filter((unit) => unit.status === 'Active' && unit.coverageZips.includes(zip));
}

export function isPenaltyWindow(appointment: Appointment, settings: Settings): boolean {
  const start = toDateTime(appointment.date, appointment.startTime).getTime();
  const now = Date.now();
  const hoursUntilAppointment = (start - now) / (1000 * 60 * 60);
  return hoursUntilAppointment > 0 && hoursUntilAppointment <= settings.cancellationPenaltyHours;
}

export function unitDailyLoad(unitId: string, date: string, appointments: Appointment[]): number {
  return appointments
    .filter((appointment) => appointment.unitId === unitId && appointment.date === date && appointment.status !== 'Cancelled')
    .reduce((sum, appointment) => sum + appointment.durationMinutes + appointment.travelBufferMinutes, 0);
}

export function appointmentCountByStatus(appointments: Appointment[]) {
  return appointments.reduce<Record<string, number>>((acc, appointment) => {
    acc[appointment.status] = (acc[appointment.status] ?? 0) + 1;
    return acc;
  }, {});
}

export function nextId(prefix: string): string {
  return `${prefix}-${Date.now().toString().slice(-7)}`;
}
