import { createContext, Dispatch, ReactNode, SetStateAction, useContext, useEffect, useState } from 'react';
import { mockAppointments, mockClients, mockPets, mockServices, mockSettings, mockUnits } from '../data/mockData';
import { Appointment, Client, Pet, Role, Service, Settings, Unit } from '../types';
import { loadFromStorage, saveToStorage, storageKeys } from '../utils/storage';

type Setter<T> = Dispatch<SetStateAction<T>>;

interface DataContextValue {
  activeRole: Role;
  setActiveRole: Setter<Role>;
  clients: Client[];
  setClients: Setter<Client[]>;
  pets: Pet[];
  setPets: Setter<Pet[]>;
  units: Unit[];
  setUnits: Setter<Unit[]>;
  appointments: Appointment[];
  setAppointments: Setter<Appointment[]>;
  services: Service[];
  setServices: Setter<Service[]>;
  settings: Settings;
  setSettings: Setter<Settings>;
  resetDemoData: () => void;
}

const DataContext = createContext<DataContextValue | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [activeRole, setActiveRole] = useState<Role>(() => loadFromStorage<Role>(storageKeys.activeRole, ''));
  const [clients, setClients] = useState<Client[]>(() => loadFromStorage<Client[]>(storageKeys.clients, mockClients));
  const [pets, setPets] = useState<Pet[]>(() => loadFromStorage<Pet[]>(storageKeys.pets, mockPets));
  const [units, setUnits] = useState<Unit[]>(() => loadFromStorage<Unit[]>(storageKeys.units, mockUnits));
  const [appointments, setAppointments] = useState<Appointment[]>(() => loadFromStorage<Appointment[]>(storageKeys.appointments, mockAppointments));
  const [services, setServices] = useState<Service[]>(() => loadFromStorage<Service[]>(storageKeys.services, mockServices));
  const [settings, setSettings] = useState<Settings>(() => loadFromStorage<Settings>(storageKeys.settings, mockSettings));

  useEffect(() => saveToStorage(storageKeys.activeRole, activeRole), [activeRole]);
  useEffect(() => saveToStorage(storageKeys.clients, clients), [clients]);
  useEffect(() => saveToStorage(storageKeys.pets, pets), [pets]);
  useEffect(() => saveToStorage(storageKeys.units, units), [units]);
  useEffect(() => saveToStorage(storageKeys.appointments, appointments), [appointments]);
  useEffect(() => saveToStorage(storageKeys.services, services), [services]);
  useEffect(() => saveToStorage(storageKeys.settings, settings), [settings]);

  function resetDemoData() {
    setClients(mockClients);
    setPets(mockPets);
    setUnits(mockUnits);
    setAppointments(mockAppointments);
    setServices(mockServices);
    setSettings(mockSettings);
  }

  return (
    <DataContext.Provider
      value={{
        activeRole,
        setActiveRole,
        clients,
        setClients,
        pets,
        setPets,
        units,
        setUnits,
        appointments,
        setAppointments,
        services,
        setServices,
        settings,
        setSettings,
        resetDemoData
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used inside DataProvider');
  }
  return context;
}
