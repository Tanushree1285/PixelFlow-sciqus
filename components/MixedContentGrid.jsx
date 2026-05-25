'use client';

import DashboardCard from './DashboardCard';

const stats = [
  { id: 1, label: 'Active Users', value: '12,458', change: '+12.5%', icon: '👥' },
  { id: 2, label: 'Total Revenue', value: '$284K', change: '+23.8%', icon: '💰' },
  { id: 3, label: 'Conversion Rate', value: '3.8%', change: '+1.2%', icon: '📈' },
  { id: 4, label: 'Avg. Session', value: '4m 32s', change: '+8.3%', icon: '⏱️' },
];

export default function MixedContentGrid() {
  return (
    <DashboardCard>
      <div className="mb-4">
        <h2 className="text-xl font-bold text-stone-800">Quick Insights</h2>
        <p className="text-stone-400 text-sm mt-1">Real-time performance metrics</p>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-2 gap-3">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-stone-50 rounded-xl p-3.5 border border-stone-100 hover:border-amber-200 hover:bg-amber-50/40 transition-all duration-300 group flex flex-col justify-center"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">{stat.icon}</span>
                <span className="text-emerald-600 text-[10px] font-bold bg-emerald-50 px-2 py-0.5 rounded-full">
                  {stat.change}
                </span>
              </div>
              <p className="text-stone-400 text-xs mb-0.5">{stat.label}</p>
              <p className="text-stone-800 font-bold text-base sm:text-lg">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
