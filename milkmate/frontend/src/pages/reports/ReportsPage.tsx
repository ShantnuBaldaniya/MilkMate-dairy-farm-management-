import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getReportSummary, exportExcel, exportPdf } from '../../api/reports';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { Download } from 'lucide-react';

const monthly = [
  { name: 'Jan', revenue: 12000, expense: 6500 },
  { name: 'Feb', revenue: 15000, expense: 7400 },
  { name: 'Mar', revenue: 17000, expense: 8200 },
  { name: 'Apr', revenue: 16000, expense: 9000 },
  { name: 'May', revenue: 18500, expense: 9500 },
];

export const ReportsPage = () => {
  const [downloadMessage, setDownloadMessage] = useState('');
  const reportQuery = useQuery(['reportSummary'], getReportSummary);

  const handleDownload = async (type: 'pdf' | 'excel') => {
    setDownloadMessage(`Preparing ${type.toUpperCase()} export...`);
    try {
      const blob = await (type === 'pdf' ? exportPdf() : exportExcel());
      const file = new Blob([blob], { type: type === 'pdf' ? 'application/pdf' : 'application/vnd.ms-excel' });
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = `milkmate-report.${type === 'pdf' ? 'pdf' : 'xlsx'}`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
      setDownloadMessage(`Downloaded ${type.toUpperCase()} report.`);
    } catch {
      setDownloadMessage(`Failed to export ${type.toUpperCase()}.`);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm text-emerald-300">Reports and analytics</p>
          <h1 className="mt-2 text-3xl font-semibold text-white">Profit & loss</h1>
          <p className="mt-2 text-sm text-slate-400">Create actionable reports and export live farm data.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="success" onClick={() => handleDownload('pdf')}>
            <Download className="mr-2 h-4 w-4" /> Download PDF
          </Button>
          <Button variant="secondary" onClick={() => handleDownload('excel')}>
            <Download className="mr-2 h-4 w-4" /> Export Excel
          </Button>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-3 lg:grid-cols-2">
        {['Profit', 'Revenue', 'Expenses'].map((value) => (
          <Card key={value} className="space-y-3">
            <p className="text-sm text-slate-400">{value}</p>
            <p className="text-3xl font-semibold text-white">{reportQuery.data?.[value.toLowerCase()] ?? '--'}</p>
            <p className="text-sm text-slate-500">This month</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Revenue vs expense</h2>
            <span className="text-sm text-slate-400">Monthly chart</span>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthly} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(148,163,184,0.2)' }} />
                <Line type="monotone" dataKey="revenue" stroke="#34d399" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="expense" stroke="#60a5fa" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Sales breakdown</h2>
            <span className="text-sm text-slate-400">Insights</span>
          </div>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid rgba(148,163,184,0.2)' }} />
                <Bar dataKey="revenue" fill="#34d399" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      {downloadMessage ? <p className="text-sm text-slate-400">{downloadMessage}</p> : null}
    </div>
  );
};
