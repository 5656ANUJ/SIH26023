'use client';

import { useState } from 'react';
import { mockExtractedEntities } from '@/lib/mock-data';
import { UploadCloud, FileText, CheckCircle2, ChevronRight, Download, Server, RefreshCw } from 'lucide-react';

export default function DocumentsPage() {
  const [isUploading, setIsUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  
  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">AI Document Processing</h1>
          <p className="text-sm text-slate-500 mt-1">Upload and extract structured data using PaddleOCR & PyMuPDF pipeline.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1 min-h-0">
        
        {/* Left Column: Upload & Queue */}
        <div className="lg:col-span-1 flex flex-col gap-6 h-full">
          {/* Upload Zone */}
          <div className="border-2 border-dashed border-slate-300 rounded-xl bg-slate-50 p-8 flex flex-col items-center justify-center text-center transition-colors hover:bg-slate-100 hover:border-blue-400 cursor-pointer">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-full mb-4">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-sm font-semibold text-slate-900 mb-1">Click to upload or drag and drop</h3>
            <p className="text-xs text-slate-500 max-w-xs mb-4">PDF, Scanned PDF, Images, Excel, or DOCX (max 50MB)</p>
            <button 
              className="inline-flex items-center justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50"
              onClick={() => setIsUploading(true)}
            >
              Select Files
            </button>
          </div>

          {/* Processing Pipeline Info */}
          <div className="rounded-xl border border-slate-200 bg-white shadow-sm flex-1 overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-slate-900">Processing Status</h3>
              <span className="inline-flex items-center rounded-md bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700">
                Pipeline Active
              </span>
            </div>
            <div className="p-4 flex-1 overflow-y-auto space-y-4">
               <PipelineStep name="OCR (PaddleOCR)" status="active" />
               <PipelineStep name="Extract Tables (Camelot)" status="waiting" />
               <PipelineStep name="Extract Metadata (Unstructured)" status="waiting" />
               <PipelineStep name="Embeddings (BGE)" status="waiting" />
               <PipelineStep name="Store JSON (PostgreSQL)" status="waiting" />
            </div>
          </div>
        </div>

        {/* Right Column: Extraction Results */}
        <div className="lg:col-span-2 rounded-xl border border-slate-200 bg-white shadow-sm flex flex-col h-full overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
             <div className="flex items-center gap-2">
               <FileText className="w-5 h-5 text-blue-600" />
               <h3 className="text-sm font-semibold text-slate-900">{mockExtractedEntities.fileName}</h3>
             </div>
             <div className="flex gap-2">
               <button className="inline-flex items-center gap-1.5 rounded-md bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 shadow-sm ring-1 ring-inset ring-slate-300 hover:bg-slate-50">
                 <Download className="w-4 h-4" /> JSON
               </button>
               <button className="inline-flex items-center gap-1.5 rounded-md bg-blue-600 px-2.5 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-blue-500">
                 <Server className="w-4 h-4" /> Index to Qdrant
               </button>
             </div>
          </div>

          <div className="flex-1 overflow-y-auto p-0">
             <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50 sticky top-0">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Field</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Extracted Value</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Page</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Confidence</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-slate-200">
                  {mockExtractedEntities.entities.map((entity, idx) => (
                    <tr key={idx} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{entity.field}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-mono bg-slate-50/50">{entity.value}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">Pg. {entity.page}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <ConfidenceBadge score={entity.confidence} />
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>
        </div>

      </div>
    </div>
  );
}

function PipelineStep({ name, status }: { name: string, status: 'active' | 'waiting' | 'done' }) {
  return (
    <div className="flex items-center gap-3">
       {status === 'active' ? (
         <div className="relative flex h-5 w-5 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
         </div>
       ) : status === 'done' ? (
         <CheckCircle2 className="w-5 h-5 text-green-500" />
       ) : (
         <div className="w-5 h-5 rounded-full border-2 border-slate-200" />
       )}
       <span className={`text-sm font-medium ${status === 'active' ? 'text-blue-700' : status === 'done' ? 'text-slate-900' : 'text-slate-400'}`}>
         {name}
       </span>
    </div>
  )
}

function ConfidenceBadge({ score }: { score: number }) {
  const percentage = (score * 100).toFixed(1);
  let colorClass = "bg-green-50 text-green-700 ring-green-600/20";
  if (score < 0.9) colorClass = "bg-yellow-50 text-yellow-800 ring-yellow-600/20";
  if (score < 0.7) colorClass = "bg-red-50 text-red-700 ring-red-600/10";

  return (
    <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${colorClass}`}>
      {percentage}%
    </span>
  );
}
