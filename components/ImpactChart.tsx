
import React from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { year: '2019', impact: 120, goal: 100 },
  { year: '2020', impact: 280, goal: 200 },
  { year: '2021', impact: 450, goal: 400 },
  { year: '2022', impact: 610, goal: 700 },
  { year: '2023', impact: 850, goal: 1000 },
  { year: '2024', impact: 1100, goal: 1200 },
];

const ImpactChart: React.FC = () => {
  return (
    <section id="impact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Growing Impact</h2>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Every dollar donated and every hour volunteered contributes to a measurable difference in our global environment.
          </p>
        </div>

        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-xl">
          <div className="h-[400px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorImpact" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis 
                  dataKey="year" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#64748b', fontSize: 12 }}
                  tickFormatter={(val) => `${val}k`}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '12px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                    backgroundColor: '#fff'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="impact" 
                  name="Trees Planted (thousands)"
                  stroke="#10b981" 
                  strokeWidth={4}
                  fillOpacity={1} 
                  fill="url(#colorImpact)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="block text-slate-500 text-sm uppercase font-bold tracking-wider mb-1">Success Rate</span>
              <span className="text-2xl font-bold text-emerald-600">92%</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="block text-slate-500 text-sm uppercase font-bold tracking-wider mb-1">Funds to Projects</span>
              <span className="text-2xl font-bold text-emerald-600">88%</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="block text-slate-500 text-sm uppercase font-bold tracking-wider mb-1">Avg Donation</span>
              <span className="text-2xl font-bold text-emerald-600">$45</span>
            </div>
            <div className="p-4 bg-white rounded-xl border border-slate-200">
              <span className="block text-slate-500 text-sm uppercase font-bold tracking-wider mb-1">Local Partners</span>
              <span className="text-2xl font-bold text-emerald-600">140+</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactChart;
