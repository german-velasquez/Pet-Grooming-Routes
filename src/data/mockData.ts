import { Appointment, Client, Pet, Service, Settings, Unit } from '../types';

export const mockClients: Client[] = [
  {
    id: 'c-1001',
    name: 'Amanda Brooks',
    phone: '(407) 555-0142',
    email: 'amanda.brooks@example.com',
    address: '1420 Lakeview Ave',
    city: 'Orlando',
    state: 'FL',
    zip: '32801',
    leadSource: 'Google Business Profile',
    tags: ['Recurring', 'Mobile grooming'],
    status: 'VIP',
    notes: 'Prefers early morning appointments and SMS reminders.'
  },
  {
    id: 'c-1002',
    name: 'Michael Rivera',
    phone: '(407) 555-0188',
    email: 'm.rivera@example.com',
    address: '880 Palm Ridge Ct',
    city: 'Winter Park',
    state: 'FL',
    zip: '32789',
    leadSource: 'Instagram Ad',
    tags: ['Two dogs', 'Price sensitive'],
    status: 'Active',
    notes: 'Asked about two-pet discount and dental cleaning add-on.'
  },
  {
    id: 'c-1003',
    name: 'Sarah Collins',
    phone: '(407) 555-0119',
    email: 'sarah.collins@example.com',
    address: '52 Magnolia Square',
    city: 'Windermere',
    state: 'FL',
    zip: '34786',
    leadSource: 'Referral',
    tags: ['Senior pet', 'Medical notes'],
    status: 'Active',
    notes: 'Dog has hip sensitivity. Requires gentle handling.'
  },
  {
    id: 'c-1004',
    name: 'Daniel Thompson',
    phone: '(321) 555-0190',
    email: 'daniel.thompson@example.com',
    address: '7018 Cypress Way',
    city: 'Kissimmee',
    state: 'FL',
    zip: '34741',
    leadSource: 'Website',
    tags: ['New client', 'Website booking'],
    status: 'Lead',
    notes: 'Requested availability for Saturday routes.'
  },
  {
    id: 'c-1005',
    name: 'Jessica Miller',
    phone: '(407) 555-0107',
    email: 'jessica.miller@example.com',
    address: '199 Market St',
    city: 'Orlando',
    state: 'FL',
    zip: '32803',
    leadSource: 'Walk-in',
    tags: ['Fixed location', 'Puppy'],
    status: 'Active',
    notes: 'Uses fixed location when van schedule is full.'
  }
];

export const mockPets: Pet[] = [
  { id: 'p-2001', clientId: 'c-1001', name: 'Luna', breed: 'Mini Poodle', size: 'Small', birthday: '2021-04-12', age: 5, medicalNotes: 'Mild skin allergy. Use hypoallergenic shampoo.', temperament: 'Calm', preferredGroomer: 'Nina' },
  { id: 'p-2002', clientId: 'c-1001', name: 'Rocky', breed: 'French Bulldog', size: 'Small', birthday: '2020-10-25', age: 5, medicalNotes: 'Avoid high heat dryers.', temperament: 'Friendly' },
  { id: 'p-2003', clientId: 'c-1002', name: 'Max', breed: 'Golden Retriever', size: 'Large', birthday: '2019-02-08', age: 7, medicalNotes: 'No known issues.', temperament: 'Energetic', preferredGroomer: 'Carlos' },
  { id: 'p-2004', clientId: 'c-1002', name: 'Bella', breed: 'Cocker Spaniel', size: 'Medium', birthday: '2022-07-19', age: 3, medicalNotes: 'Ear cleaning recommended.', temperament: 'Nervous at first' },
  { id: 'p-2005', clientId: 'c-1003', name: 'Buddy', breed: 'Labrador Mix', size: 'Large', birthday: '2016-11-03', age: 9, medicalNotes: 'Senior dog. Hip sensitivity.', temperament: 'Gentle' },
  { id: 'p-2006', clientId: 'c-1003', name: 'Coco', breed: 'Shih Tzu', size: 'Small', birthday: '2020-08-14', age: 5, medicalNotes: 'Watery eyes. Clean face carefully.', temperament: 'Quiet' },
  { id: 'p-2007', clientId: 'c-1004', name: 'Charlie', breed: 'Australian Shepherd', size: 'Medium', birthday: '2021-12-01', age: 4, medicalNotes: 'Thick coat; needs deshedding.', temperament: 'Active' },
  { id: 'p-2008', clientId: 'c-1004', name: 'Daisy', breed: 'Beagle', size: 'Medium', birthday: '2023-01-28', age: 3, medicalNotes: 'No known issues.', temperament: 'Social' },
  { id: 'p-2009', clientId: 'c-1005', name: 'Milo', breed: 'Yorkshire Terrier', size: 'Small', birthday: '2024-03-03', age: 2, medicalNotes: 'Puppy package. Keep sessions short.', temperament: 'Playful' },
  { id: 'p-2010', clientId: 'c-1005', name: 'Zeus', breed: 'German Shepherd', size: 'Large', birthday: '2018-06-29', age: 7, medicalNotes: 'Sensitive paws.', temperament: 'Protective but trained' }
];

export const mockUnits: Unit[] = [
  {
    id: 'u-3001',
    name: 'Van 01 - Downtown Route',
    type: 'Van',
    technician: 'Nina Parker',
    status: 'Active',
    baseAddress: '120 Grooming Hub Dr',
    city: 'Orlando',
    state: 'FL',
    coverageZips: ['32801', '32803', '32806', '32804'],
    dailyCapacityHours: 8,
    notes: 'Best for downtown and north Orlando routes.'
  },
  {
    id: 'u-3002',
    name: 'Van 02 - West Route',
    type: 'Van',
    technician: 'Carlos Mendes',
    status: 'Active',
    baseAddress: '120 Grooming Hub Dr',
    city: 'Orlando',
    state: 'FL',
    coverageZips: ['34786', '34787', '32836', '32819'],
    dailyCapacityHours: 8,
    notes: 'Prioritize Windermere and west Orlando.'
  },
  {
    id: 'u-3003',
    name: 'PetRoute Studio - Kissimmee',
    type: 'Fixed Location',
    technician: 'Olivia Grant',
    status: 'Active',
    baseAddress: '500 Paw Care Blvd',
    city: 'Kissimmee',
    state: 'FL',
    coverageZips: ['34741', '34744', '34746', '32824'],
    dailyCapacityHours: 10,
    notes: 'Use when mobile vans are full or client prefers fixed location.'
  }
];

export const mockServices: Service[] = [
  { id: 's-4001', name: 'Full Grooming', category: 'Grooming', baseDurationMinutes: 90, priceBySize: { Small: 75, Medium: 95, Large: 125 }, active: true },
  { id: 's-4002', name: 'Bath & Brush', category: 'Grooming', baseDurationMinutes: 60, priceBySize: { Small: 45, Medium: 60, Large: 80 }, active: true },
  { id: 's-4003', name: 'Teeth Cleaning', category: 'Dental', baseDurationMinutes: 25, priceBySize: { Small: 35, Medium: 40, Large: 45 }, active: true },
  { id: 's-4004', name: 'Nail Trim', category: 'Add-on', baseDurationMinutes: 15, priceBySize: { Small: 15, Medium: 18, Large: 22 }, active: true },
  { id: 's-4005', name: 'Deshedding Treatment', category: 'Care', baseDurationMinutes: 35, priceBySize: { Small: 28, Medium: 42, Large: 58 }, active: true },
  { id: 's-4006', name: 'Puppy Intro Session', category: 'Care', baseDurationMinutes: 40, priceBySize: { Small: 40, Medium: 50, Large: 65 }, active: true }
];

export const mockSettings: Settings = {
  smallDogTimeMultiplier: 0.85,
  mediumDogTimeMultiplier: 1,
  largeDogTimeMultiplier: 1.25,
  secondPetDiscountPercent: 10,
  threePlusPetDiscountPercent: 15,
  largeSmallComboDiscountPercent: 8,
  defaultTravelBufferMinutes: 25,
  cancellationPenaltyHours: 6,
  cancellationPenaltyAmount: 35
};

export const mockAppointments: Appointment[] = [
  { id: 'a-5001', clientId: 'c-1001', petIds: ['p-2001'], unitId: 'u-3001', serviceIds: ['s-4001', 's-4003'], date: '2026-06-08', startTime: '09:00', endTime: '11:05', address: '1420 Lakeview Ave', city: 'Orlando', state: 'FL', zip: '32801', status: 'Scheduled', price: 110, durationMinutes: 125, travelBufferMinutes: 25, paymentStatus: 'Authorized', paymentMethod: 'Card on file', notes: 'Use hypoallergenic shampoo.', createdAt: '2026-06-01T13:20:00Z' },
  { id: 'a-5002', clientId: 'c-1002', petIds: ['p-2003', 'p-2004'], unitId: 'u-3002', serviceIds: ['s-4002', 's-4003'], date: '2026-06-08', startTime: '10:30', endTime: '13:15', address: '880 Palm Ridge Ct', city: 'Winter Park', state: 'FL', zip: '32789', status: 'Scheduled', price: 203, durationMinutes: 165, travelBufferMinutes: 25, paymentStatus: 'Pending', paymentMethod: 'Payment link', notes: 'ZIP not in standard coverage; dispatcher approved exception.', createdAt: '2026-06-02T15:44:00Z' },
  { id: 'a-5003', clientId: 'c-1003', petIds: ['p-2005'], unitId: 'u-3002', serviceIds: ['s-4001', 's-4005'], date: '2026-06-09', startTime: '08:30', endTime: '11:10', address: '52 Magnolia Square', city: 'Windermere', state: 'FL', zip: '34786', status: 'Scheduled', price: 183, durationMinutes: 160, travelBufferMinutes: 25, paymentStatus: 'Authorized', paymentMethod: 'Card on file', notes: 'Senior dog; slow handling.', createdAt: '2026-06-02T16:01:00Z' },
  { id: 'a-5004', clientId: 'c-1005', petIds: ['p-2009'], unitId: 'u-3003', serviceIds: ['s-4006'], date: '2026-06-09', startTime: '12:00', endTime: '12:40', address: '500 Paw Care Blvd', city: 'Kissimmee', state: 'FL', zip: '34741', status: 'Scheduled', price: 40, durationMinutes: 40, travelBufferMinutes: 0, paymentStatus: 'Paid', paymentMethod: 'POS', notes: 'Puppy intro at fixed location.', createdAt: '2026-06-02T18:02:00Z' },
  { id: 'a-5005', clientId: 'c-1004', petIds: ['p-2007'], unitId: 'u-3003', serviceIds: ['s-4002', 's-4005'], date: '2026-06-10', startTime: '13:00', endTime: '14:55', address: '7018 Cypress Way', city: 'Kissimmee', state: 'FL', zip: '34741', status: 'Scheduled', price: 102, durationMinutes: 115, travelBufferMinutes: 0, paymentStatus: 'Pending', paymentMethod: 'Payment link', notes: 'New client.', createdAt: '2026-06-04T14:07:00Z' },
  { id: 'a-5006', clientId: 'c-1001', petIds: ['p-2002'], unitId: 'u-3001', serviceIds: ['s-4002'], date: '2026-06-05', startTime: '09:00', endTime: '09:50', address: '1420 Lakeview Ave', city: 'Orlando', state: 'FL', zip: '32801', status: 'Completed', price: 45, durationMinutes: 50, travelBufferMinutes: 25, paymentStatus: 'Paid', paymentMethod: 'Card on file', notes: 'Completed without issues.', createdAt: '2026-05-29T13:20:00Z' },
  { id: 'a-5007', clientId: 'c-1002', petIds: ['p-2004'], unitId: 'u-3001', serviceIds: ['s-4001'], date: '2026-06-05', startTime: '11:00', endTime: '12:30', address: '880 Palm Ridge Ct', city: 'Winter Park', state: 'FL', zip: '32789', status: 'Completed', price: 95, durationMinutes: 90, travelBufferMinutes: 25, paymentStatus: 'Paid', paymentMethod: 'Card on file', notes: 'Ear cleaning recommended next visit.', createdAt: '2026-05-30T13:20:00Z' },
  { id: 'a-5008', clientId: 'c-1003', petIds: ['p-2006'], unitId: 'u-3002', serviceIds: ['s-4001', 's-4003'], date: '2026-06-06', startTime: '10:00', endTime: '12:05', address: '52 Magnolia Square', city: 'Windermere', state: 'FL', zip: '34786', status: 'Completed', price: 110, durationMinutes: 125, travelBufferMinutes: 25, paymentStatus: 'Paid', paymentMethod: 'Card on file', notes: 'Face cleaned carefully.', createdAt: '2026-06-01T13:20:00Z' },
  { id: 'a-5009', clientId: 'c-1005', petIds: ['p-2010'], unitId: 'u-3003', serviceIds: ['s-4002', 's-4004'], date: '2026-06-06', startTime: '14:00', endTime: '15:32', address: '500 Paw Care Blvd', city: 'Kissimmee', state: 'FL', zip: '34741', status: 'Completed', price: 102, durationMinutes: 92, travelBufferMinutes: 0, paymentStatus: 'Paid', paymentMethod: 'POS', notes: 'Paw sensitivity noted.', createdAt: '2026-06-01T19:20:00Z' },
  { id: 'a-5010', clientId: 'c-1004', petIds: ['p-2008'], unitId: 'u-3003', serviceIds: ['s-4002'], date: '2026-06-07', startTime: '08:30', endTime: '09:30', address: '500 Paw Care Blvd', city: 'Kissimmee', state: 'FL', zip: '34741', status: 'In Progress', price: 60, durationMinutes: 60, travelBufferMinutes: 0, paymentStatus: 'Authorized', paymentMethod: 'Card', notes: 'Demo in-progress appointment.', createdAt: '2026-06-07T11:00:00Z' },
  { id: 'a-5011', clientId: 'c-1001', petIds: ['p-2001', 'p-2002'], unitId: 'u-3001', serviceIds: ['s-4002', 's-4004'], date: '2026-06-11', startTime: '09:30', endTime: '11:35', address: '1420 Lakeview Ave', city: 'Orlando', state: 'FL', zip: '32801', status: 'Scheduled', price: 110, durationMinutes: 125, travelBufferMinutes: 25, paymentStatus: 'Pending', paymentMethod: 'Payment link', notes: 'Two-dog discount applied.', createdAt: '2026-06-05T11:00:00Z' },
  { id: 'a-5012', clientId: 'c-1002', petIds: ['p-2003'], unitId: 'u-3002', serviceIds: ['s-4001'], date: '2026-06-11', startTime: '13:00', endTime: '15:18', address: '880 Palm Ridge Ct', city: 'Winter Park', state: 'FL', zip: '32789', status: 'Changed', price: 125, durationMinutes: 138, travelBufferMinutes: 25, paymentStatus: 'Authorized', paymentMethod: 'Card', notes: 'Changed from 06/10 to 06/11.', createdAt: '2026-06-05T14:00:00Z' },
  { id: 'a-5013', clientId: 'c-1005', petIds: ['p-2009'], unitId: 'u-3003', serviceIds: ['s-4006', 's-4004'], date: '2026-06-12', startTime: '10:00', endTime: '10:55', address: '500 Paw Care Blvd', city: 'Kissimmee', state: 'FL', zip: '34741', status: 'Scheduled', price: 55, durationMinutes: 55, travelBufferMinutes: 0, paymentStatus: 'Pending', paymentMethod: 'Payment link', notes: 'Add nail trim.', createdAt: '2026-06-05T17:00:00Z' },
  { id: 'a-5014', clientId: 'c-1003', petIds: ['p-2005', 'p-2006'], unitId: 'u-3002', serviceIds: ['s-4002'], date: '2026-06-12', startTime: '12:30', endTime: '15:18', address: '52 Magnolia Square', city: 'Windermere', state: 'FL', zip: '34786', status: 'Scheduled', price: 113, durationMinutes: 168, travelBufferMinutes: 25, paymentStatus: 'Authorized', paymentMethod: 'Card on file', notes: 'Large + small combo.', createdAt: '2026-06-06T17:00:00Z' },
  { id: 'a-5015', clientId: 'c-1004', petIds: ['p-2007'], unitId: 'u-3003', serviceIds: ['s-4001', 's-4003'], date: '2026-06-13', startTime: '09:00', endTime: '11:25', address: '500 Paw Care Blvd', city: 'Kissimmee', state: 'FL', zip: '34741', status: 'Cancelled', price: 135, durationMinutes: 145, travelBufferMinutes: 0, paymentStatus: 'Refunded', paymentMethod: 'Card', notes: 'Client cancelled. Refund processed.', createdAt: '2026-06-06T19:00:00Z' }
];
