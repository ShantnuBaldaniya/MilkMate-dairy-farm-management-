import { useQuery } from '@tanstack/react-query';
import { AreaChart, Area, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell } from 'recharts';
import { Card } from '../../components/ui/Card';
import { getTotalExpense, getTotalIncome, getProfit, getReportOverview, getTotalMilk, getTotalSaleMilk, getTotalProductSale } from '../../api/dashboard';
import { Badge } from '../../components/ui/Badge';
import { AnimatePresence, motion } from 'framer-motion';

const activity = [
  { title: 'Added new animal', time: '2h ago' },
  { title: 'Updated expense report', time: '5h ago' },
  { title: 'Recorded milk sale', time: '1d ago' },
];

export const DashboardPage = () => {
  const totalMilk = useQuery(['totalMilk'], getTotalMilk);
  const totalIncome = useQuery(['totalIncome'], getTotalIncome);
  const totalExpense = useQuery(['totalExpense'], getTotalExpense);
  const profit = useQuery(['profit'], getProfit);
  const reportOverview = useQuery(['reportOverview'], getReportOverview);
  const saleMilk = useQuery(['saleMilk'], getTotalSaleMilk);
  const productSale = useQuery(['productSale'], getTotalProductSale);

  const chartData = [
    { month: 'Jan', income: 18000, expense: 8000 },
    { month: 'Feb', income: 22000, expense: 9000 },
    { month: 'Mar', income: 24000, expense: 11500 },
    { month: 'Apr', income: 21000, expense: 8800 },
    { month: 'May', income: 26000, expense: 10500 },
  ];

  const salesData = [
    { name: 'Milk', value: saleMilk.data?.total || 400 },
    { name: 'Products', value: productSale.data?.total || 260 },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-5 lg:grid-cols-2">
        {[
          { label: 'Total Milk', value: totalMilk.data?.total || '—', trend: 'Monthly growth' },
          { label: 'Total Income', value: totalIncome.data?.total || '—', trend: 'Revenue stability' },
          { label: 'Total Expense', value: totalExpense.data?.total || '—', trend: 'Cost control' },
          { label: 'Profit', value: profit.data?.total || '—', trend: 'Net performance' },
          { label: 'Operations', value: reportOverview.data?.summary || 'Active', trend: 'Overview' },
        ].map((item) => (
          <Card key={item.label} className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm text-slate-400">{item.label}</p>
              <Badge variant="success">Live</Badge>
            </div>
            <p className="text-3xl font-semibold text-white">{item.value}</p>
            <p className="text-sm text-slate-500">{item.trend}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
        <Card className="xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Monthly income vs expense</p>
              <h2 className="text-lg font-semibold text-white">Income analytics</h2>
            </div>
            <Badge variant="secondary">Updated</Badge>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="income" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#34d399" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="expense" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#60a5fa" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#60a5fa" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(148,163,184,0.2)' }} />
                <Area type="monotone" dataKey="income" stroke="#34d399" fill="url(#income)" strokeWidth={3} />
                <Area type="monotone" dataKey="expense" stroke="#60a5fa" fill="url(#expense)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Sales mix</p>
              <h2 className="text-lg font-semibold text-white">Product vs milk</h2>
            </div>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={salesData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90} paddingAngle={5}>
                  {salesData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#34d399' : '#60a5fa'} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(148,163,184,0.2)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      <div className="grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
        <Card className="xl:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Upcoming vaccines</p>
              <h2 className="text-lg font-semibold text-white">Reminder schedule</h2>
            </div>
            <Badge variant="warning">3 due</Badge>
          </div>
          <div className="space-y-4">
            {['Herd A - Bovine', 'Herd B - Jersey', 'Calf Group'].map((task) => (
              <div key={task} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-white">{task}</p>
                  <span className="text-sm text-slate-400">Tomorrow</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">Schedule vaccination, update records, and prepare supplies.</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">Recent activity</p>
              <h2 className="text-lg font-semibold text-white">Farm timeline</h2>
            </div>
          </div>
          <div className="space-y-3">
            <AnimatePresence>
              {activity.map((item) => (
                <motion.div key={item.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="rounded-3xl border border-white/10 bg-slate-900/80 p-4">
                  <p className="font-medium text-white">{item.title}</p>
                  <p className="text-sm text-slate-500">{item.time}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </div>
  );
};
