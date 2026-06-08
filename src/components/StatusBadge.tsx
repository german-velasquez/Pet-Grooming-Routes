const styles: Record<string, string> = {
  Scheduled: 'bg-blue-50 text-blue-700 ring-blue-200',
  'In Progress': 'bg-amber-50 text-amber-700 ring-amber-200',
  Completed: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Changed: 'bg-purple-50 text-purple-700 ring-purple-200',
  Cancelled: 'bg-rose-50 text-rose-700 ring-rose-200',
  Paid: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Authorized: 'bg-blue-50 text-blue-700 ring-blue-200',
  Pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  Refunded: 'bg-slate-100 text-slate-700 ring-slate-200',
  Active: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Inactive: 'bg-slate-100 text-slate-700 ring-slate-200',
  Maintenance: 'bg-orange-50 text-orange-700 ring-orange-200',
  Lead: 'bg-indigo-50 text-indigo-700 ring-indigo-200',
  VIP: 'bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-200'
};

export function StatusBadge({ value }: { value: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${styles[value] ?? 'bg-slate-100 text-slate-700 ring-slate-200'}`}>
      {value}
    </span>
  );
}
