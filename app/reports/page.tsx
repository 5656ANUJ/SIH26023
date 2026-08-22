'use client';

import { useState } from 'react';
import { FileText, Download, Loader2, PieChart, BarChart2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const reportTypes = [
  { id: 'production', name: 'Production Report', desc: 'Monthly output across all mines' },
  { id: 'executive', name: 'Executive Summary', desc: 'High-level insights for management' },
  { id: 'parliament', name: 'Parliamentary Response', desc: 'Formal formatting for ministry questions' },
  { id: 'annual', name: 'Annual Report', desc: 'Comprehensive yearly review' },
];

export default function ReportsPage() {
  const [selectedType, setSelectedType] = useState(reportTypes[0].id);
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportContent, setReportContent] = useState<string | null>(null);

  const handleGenerate = async () => {
    setIsGenerating(true);
    setReportContent(null);
    try {
      const res = await fetch('/api/report', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: selectedType })
      });
      const data = await res.json();
      setReportContent(data.text);
    } catch (e) {
      console.error(e);
      setReportContent("Error generating report. Please check server logs.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Automated Report Generator</h1>
          <p className="text-sm text-slate-500 mt-1">Generate dynamic, data-backed reports instantly for officials and parliament.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-1 min-h-0">
        
        {/* Config Panel */}
        <div className="lg:col-span-1 rounded-xl border border-slate-200 bg-white shadow-sm p-5 flex flex-col gap-6 overflow-y-auto">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Select Report Type</h3>
            <div className="space-y-2">
              {reportTypes.map(rt => (
                <label 
                  key={rt.id} 
                  className={`flex flex-col p-3 rounded-lg border cursor-pointer transition-colors ${
                    selectedType === rt.id ? 'border-blue-600 bg-blue-50/50' : 'border-slate-200 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <input 
                      type="radio" 
                      name="reportType" 
                      value={rt.id} 
                      checked={selectedType === rt.id}
                      onChange={() => setSelectedType(rt.id)}
                      className="w-4 h-4 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm font-medium text-slate-900">{rt.name}</span>
                  </div>
                  <span className="text-xs text-slate-500 mt-1 ml-6">{rt.desc}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Include Visuals</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                 <input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500" />
                 <PieChart className="w-4 h-4 text-slate-500" />
                 <span className="text-sm text-slate-700">Production Charts</span>
              </label>
              <label className="flex items-center gap-2 p-2 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
                 <input type="checkbox" defaultChecked className="rounded text-blue-600 focus:ring-blue-500" />
                 <BarChart2 className="w-4 h-4 text-slate-500" />
                 <span className="text-sm text-slate-700">Trend Analysis</span>
              </label>
            </div>
          </div>

          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="mt-auto w-full flex items-center justify-center gap-2 rounded-md bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50"
          >
            {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />}
            {isGenerating ? 'Generating via AI...' : 'Generate Report'}
          </button>
        </div>

        {/* Preview Panel */}
        <div className="lg:col-span-3 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Document Preview</h3>
            {reportContent && (
              <div className="flex gap-2">
                <button className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
                  <Download className="w-4 h-4" /> DOCX
                </button>
                <button className="inline-flex items-center gap-2 rounded-md bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
                  <Download className="w-4 h-4" /> PDF
                </button>
              </div>
            )}
          </div>
          <div className="flex-1 overflow-y-auto p-8 bg-slate-100">
            {reportContent ? (
              <div className="max-w-3xl mx-auto bg-white p-10 rounded-sm shadow-md min-h-[800px] border border-slate-200">
                <div className="prose prose-slate max-w-none prose-headings:font-bold prose-h1:text-center prose-h1:text-2xl prose-h2:text-xl prose-p:text-justify prose-table:border prose-td:border prose-th:border prose-th:bg-slate-50">
                   <ReactMarkdown>{reportContent}</ReactMarkdown>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-400">
                <FileText className="w-16 h-16 mb-4 opacity-20" />
                <p>Select settings and generate a report to preview it here.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
