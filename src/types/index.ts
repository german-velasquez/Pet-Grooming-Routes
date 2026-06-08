export type Role = 'Owner' | 'Operations Manager' | 'Dispatcher' | 'Groomer' | 'Customer Care' | '';
export type PetSize = 'Small' | 'Medium' | 'Large';
export type AppointmentStatus = 'Scheduled' | 'In Progress' | 'Completed' | 'Changed' | 'Cancelled';
export type PaymentStatus = 'Pending' | 'Authorized' | 'Paid' | 'Refunded';
export type UnitType = 'Van' | 'Fixed Location';
export type UnitStatus = 'Active' | 'Inactive' | 'Maintenance';
export type ClientStatus = 'Lead' | 'Active' | 'VIP' | 'Inactive';

export interface Client {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  leadSource: string;
  tags: string[];
  status: ClientStatus;
  notes: string;
}

export interface Pet {
  id: string;
  clientId: string;
  name: string;
  breed: string;
  size: PetSize;
  birthday: string;
  age: number;
  medicalNotes: string;
  temperament: string;
  preferredGroomer?: string;
}

export interface Unit {
  id: string;
  name: string;
  type: UnitType;
  technician: string;
  status: UnitStatus;
  baseAddress: string;
  city: string;
  state: string;
  coverageZips: string[];
  dailyCapacityHours: number;
  notes: string;
}

export interface Service {
  id: string;
  name: string;
  category: 'Grooming' | 'Dental' | 'Add-on' | 'Care';
  baseDurationMinutes: number;
  priceBySize: Record<PetSize, number>;
  active: boolean;
}

export interface Appointment {
  id: string;
  clientId: string;
  petIds: string[];
  unitId: string;
  serviceIds: string[];
  date: string;
  startTime: string;
  endTime: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  status: AppointmentStatus;
  price: number;
  durationMinutes: number;
  travelBufferMinutes: number;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  notes: string;
  createdAt: string;
}

export interface Settings {
  smallDogTimeMultiplier: number;
  mediumDogTimeMultiplier: number;
  largeDogTimeMultiplier: number;
  secondPetDiscountPercent: number;
  threePlusPetDiscountPercent: number;
  largeSmallComboDiscountPercent: number;
  defaultTravelBufferMinutes: number;
  cancellationPenaltyHours: number;
  cancellationPenaltyAmount: number;
}

export interface AppointmentQuote {
  durationMinutes: number;
  price: number;
  discountPercent: number;
  discountReason: string;
}
