import { ArrowRight, PawPrint, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Role } from '../types';

const roles: Exclude<Role, ''>[] = ['Owner', 'Operations Manager', 'Dispatcher', 'Groomer', 'Customer Care'];

export function Login() {
  const navigate = useNavigate();
  const { setActiveRole } = useData();
  const [role, setRole] = useState<Exclude<Role, ''>>('Owner');

  function handleLogin() {
    setActiveRole(role);
    navigate('/dashboard');
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-6xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <section>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200 ring-1 ring-white/10">
            <PawPrint size={18} /> Functional mockup · Frontend only
          </div>
          <h1 className="mt-8 max-w-3xl text-5xl font-bold tracking-tight md:text-7xl">
            Pet grooming routes, bookings, CRM and unit operations in one place.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            PetRoute is a navigable demo for a U.S. dog grooming company operating mobile vans and fixed locations. It uses mock data and localStorage, so the flow can be tested without a backend.
          </p>
          <div className="mt-8 grid gap-3 text-sm text-slate-300 sm:grid-cols-3">
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">ZIP-based unit assignment</div>
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">Multi-pet pricing rules</div>
            <div className="rounded-2xl bg-white/10 p-4 ring-1 ring-white/10">6-hour change/cancel penalty</div>
          </div>
        </section>

        <section className="rounded-3xl bg-white p-6 text-slate-950 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Demo access</h2>
              <p className="text-sm text-slate-500">Choose a role to simulate permissions.</p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {roles.map((item) => (
              <button
                key={item}
                onClick={() => setRole(item)}
                className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left transition ${item === role ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white hover:border-slate-400'}`}
                type="button"
              >
                <span>
                  <span className="block font-bold">{item}</span>
                  <span className={`text-sm ${item === role ? 'text-slate-300' : 'text-slate-500'}`}>Open the operational dashboard as {item.toLowerCase()}.</span>
                </span>
                <ArrowRight size={18} />
              </button>
            ))}
          </div>

          <button className="btn-primary mt-6 w-full" onClick={handleLogin} type="button">
            Enter PetRoute Mockup <ArrowRight className="ml-2" size={16} />
          </button>
        </section>
      </div>
    </div>
  );
}
