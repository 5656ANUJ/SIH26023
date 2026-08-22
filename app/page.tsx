'use client';

import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  LineChart,
  Line
} from 'recharts';
import { 
  mockDashboardStats, 
  mockProductionData, 
  mockDocuments 
} from '@/lib/mock-data';
import { FileText, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">GeoMine AI Dashboard</h1>
          <p className="text-sm text-slate-500 mt-1">Overview of geological report processing and extraction pipeline.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-500 font-medium">Data Sync:</span>
          <span className="inline-flex items-center rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700 ring-1 ring-inset ring-green-600/20">
            PostgreSQL Active
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Documents Uploaded" value={mockDashboardStats.documentsUploaded} change="+12% from last month" />
        <StatCard title="Reports Generated" value={mockDashboardStats.reportsGenerated} change="+4% from last month" />
        <StatCard title="Queries Answered" value={mockDashboardStats.queriesAnswered} change="+28% from last month" />
        <StatCard 
          title="Extraction Accuracy" 
          value={`${mockDashboardStats.extractionAccuracy}%`} 
          change="Model: Llama 3 / PaddleOCR" 
          highlight 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white shadow-sm p-6">
          <h2 className="text-base font-semibold text-slate-900 mb-6">Production Trend (Extracted Data)</h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mockProductionData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
                <Line type="monotone" dataKey="Coal India" stroke="#2563eb" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
                <Line type="monotone" dataKey="CMPDI" stroke="#0ea5e9" strokeWidth={3} dot={{r: 4}} activeDot={{r: 6}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base font-semibold text-slate-900">Processing Queue</h2>
            <a href="/documents" className="text-sm font-medium text-blue-600 hover:text-blue-500">View all</a>
          </div>
          <div className="flex-1 overflow-y-auto">
            <ul className="divide-y divide-slate-100">
              {mockDocuments.map((doc) => (
                <li key={doc.id} className="py-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-slate-100 p-2 rounded-lg">
                      <FileText className="w-5 h-5 text-slate-500" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 truncate w-32 sm:w-48">{doc.name}</p>
                      <p className="text-xs text-slate-500">{doc.type}</p>
                    </div>
                  </div>
                  <DocStatus status={doc.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, change, highlight = false }: { title: string; value: string | number; change: string; highlight?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl border ${highlight ? 'border-blue-200 bg-blue-50/50' : 'border-slate-200 bg-white'} shadow-sm px-4 py-5 sm:p-6`}>
      <dt className="truncate text-sm font-medium text-slate-500">{title}</dt>
      <dd className={`mt-2 text-3xl font-bold tracking-tight ${highlight ? 'text-blue-700' : 'text-slate-900'}`}>{value}</dd>
      <dd className="mt-2 text-xs font-medium text-slate-500">{change}</dd>
    </div>
  );
}

function DocStatus({ status }: { status: string }) {
  if (status === 'Completed') {
    return <span className="flex items-center gap-1.5 text-xs font-medium text-green-600"><CheckCircle2 className="w-4 h-4" /> Done</span>;
  }
  if (status === 'Processing') {
    return <span className="flex items-center gap-1.5 text-xs font-medium text-amber-600"><Loader2 className="w-4 h-4 animate-spin" /> OCR Running</span>;
  }
  return <span className="flex items-center gap-1.5 text-xs font-medium text-red-600"><AlertCircle className="w-4 h-4" /> Failed</span>;
}
