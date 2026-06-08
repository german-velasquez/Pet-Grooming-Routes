import { CalendarDays, ClipboardList, Dog, Home, LayoutDashboard, LogOut, MapPinned, PawPrint, RotateCcw, Settings, Users, BarChart3 } from 'lucide-react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/schedule', label: 'General Schedule', icon: CalendarDays },
  { to: '/unit-schedule', label: 'Unit Schedule', icon: MapPinned },
  { to: '/appointments/new', label: 'Create Appointment', icon: ClipboardList },
  { to: '/appointments/change-cancel', label: 'Change / Cancel', icon: RotateCcw },
  { to: '/crm', label: 'CRM Clients', icon: Users },
  { to: '/units', label: 'Units Settings', icon: Home },
  { to: '/services', label: 'Services Settings', icon: Settings },
  { to: '/reports', label: 'Reports', icon: BarChart3 }
];

export function Layout() {
  const navigate = useNavigate();
  const { activeRole, setActiveRole, resetDemoData } = useData();

  function logout() {
    setActiveRole('');
    navigate('/login');
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-slate-200 bg-white p-5 lg:block">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
            <PawPrint size={24} />
          </div>
          <div>
            <p className="text-lg font-bold leading-5">PetRoute</p>
            <p className="text-xs text-slate-500">Mobile grooming CRM</p>
          </div>
        </div>

        <nav className="mt-8 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    isActive ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 space-y-3">
          <div className="rounded-2xl bg-slate-100 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Active role</p>
            <p className="mt-1 text-sm font-bold text-slate-950">{activeRole}</p>
          </div>
          <button className="btn-secondary w-full" onClick={resetDemoData} type="button">
            Reset Demo Data
          </button>
          <button className="btn-secondary w-full" onClick={logout} type="button">
            <LogOut className="mr-2" size={16} /> Log out
          </button>
        </div>
      </aside>

      <main className="lg:pl-72">
        <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold"><Dog size={20} /> PetRoute</div>
            <button className="text-sm font-semibold text-slate-600" onClick={logout} type="button">Log out</button>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold ${isActive ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
