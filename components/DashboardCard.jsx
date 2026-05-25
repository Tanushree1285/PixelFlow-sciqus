'use client';

export default function DashboardCard({ children, className = '' }) {
  return (
    <div
      className={`bg-white rounded-2xl border border-stone-200 shadow-sm hover:shadow-md hover:shadow-stone-200/60 hover:-translate-y-0.5 transition-all duration-300 h-full flex flex-col p-6 overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
