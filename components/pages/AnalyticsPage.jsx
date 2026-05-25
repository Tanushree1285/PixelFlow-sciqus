'use client';

export default function AnalyticsPage() {
  const userGrowthData = [
    { month: 'Jan', users: 4000 },
    { month: 'Feb', users: 5200 },
    { month: 'Mar', users: 6800 },
    { month: 'Apr', users: 8200 },
    { month: 'May', users: 9500 },
    { month: 'Jun', users: 12000 }
  ];

  const revenueTrendData = [
    { week: 'Wk 1', revenue: 8000 },
    { week: 'Wk 2', revenue: 12000 },
    { week: 'Wk 3', revenue: 15000 },
    { week: 'Wk 4', revenue: 18000 }
  ];

  const getChartHeight = (value, max) => (value / max) * 180;
  const maxUsers = Math.max(...userGrowthData.map(d => d.users));
  const maxRevenue = Math.max(...revenueTrendData.map(d => d.revenue));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-stone-800 mb-2">Analytics Dashboard</h1>
        <p className="text-stone-400 text-sm sm:text-base">Monitor your key metrics and performance indicators</p>
      </div>

      {/* Analytics Cards Grid */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {[
          { label: 'Total Users', value: '24,580', change: '+12.5% from last week' },
          { label: 'Revenue', value: '$48,920', change: '+8.2% from last month' },
          { label: 'Conversion Rate', value: '3.45%', change: '+0.3% improvement' },
          { label: 'Engagement', value: '87.2%', change: '+5.1% vs previous' },
        ].map((card, i) => (
          <div key={i} className="bg-white rounded-2xl p-5 border border-stone-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300">
            <p className="text-stone-400 text-sm mb-1">{card.label}</p>
            <p className="text-3xl font-bold text-stone-800">{card.value}</p>
            <p className="text-emerald-600 text-xs mt-2 font-medium">{card.change}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6">
        {/* Chart 1: User Growth */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200">
          <h2 className="text-xl font-semibold text-stone-800 mb-4">User Growth (6 Months)</h2>
          <div className="h-56 bg-stone-50 rounded-xl p-4 flex items-end justify-between gap-2 border border-stone-100">
            {userGrowthData.map((data, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1 gap-2">
                <div className="relative h-40 w-full flex items-end justify-center group">
                  <div
                    className="w-full bg-gradient-to-t from-stone-700 to-stone-500 rounded-t transition-all duration-300 hover:from-stone-600 hover:to-stone-400 cursor-pointer"
                    style={{ height: `${getChartHeight(data.users, maxUsers)}px` }}
                  />
                  <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-stone-800 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                    {data.users.toLocaleString()}
                  </div>
                </div>
                <span className="text-xs text-stone-400">{data.month}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-stone-400 mt-3 text-center">Monthly user growth trend</p>
        </div>

        {/* Chart 2: Revenue Trend */}
        <div className="bg-white rounded-2xl p-6 border border-stone-200">
          <h2 className="text-xl font-semibold text-stone-800 mb-4">Revenue Trend (4 Weeks)</h2>
          <div className="h-56 bg-stone-50 rounded-xl p-4 flex items-end justify-between gap-3 border border-stone-100">
            {revenueTrendData.map((data, idx) => (
              <div key={idx} className="flex flex-col items-center flex-1 gap-2">
                <div className="relative h-40 w-full flex items-end justify-center group">
                  <div
                    className="w-full bg-gradient-to-t from-amber-600 to-amber-400 rounded-t transition-all duration-300 hover:from-amber-500 hover:to-amber-300 cursor-pointer"
                    style={{ height: `${getChartHeight(data.revenue, maxRevenue)}px` }}
                  />
                  <div className="absolute -top-7 left-1/2 transform -translate-x-1/2 bg-stone-800 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-10">
                    ${data.revenue.toLocaleString()}
                  </div>
                </div>
                <span className="text-xs text-stone-400">{data.week}</span>
              </div>
            ))}
          </div>
          <p className="text-sm text-stone-400 mt-3 text-center">Weekly revenue performance</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-2xl p-6 border border-stone-200">
        <h2 className="text-xl font-semibold text-stone-800 mb-4">Recent Activity</h2>
        <div className="space-y-1">
          {[
            { label: 'New user signup', time: '2 hours ago' },
            { label: 'Purchase completed', time: '5 hours ago' },
            { label: 'Feature released', time: '1 day ago' },
          ].map((item, i) => (
            <div key={i} className={`flex items-center justify-between py-3 ${i < 2 ? 'border-b border-stone-100' : ''}`}>
              <span className="text-stone-600 text-sm">{item.label}</span>
              <span className="text-xs text-stone-400">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
