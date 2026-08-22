'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Files,
  Search,
  FileBarChart,
  Settings,
  Database,
  ShieldAlert,
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Documents', href: '/documents', icon: Files },
  { name: 'AI Search', href: '/search', icon: Search },
  { name: 'Report Generator', href: '/reports', icon: FileBarChart },
];

const systemNav = [
  { name: 'Vector DB (Qdrant)', href: '#', icon: Database },
  { name: 'Audit Logs', href: '#', icon: ShieldAlert },
  { name: 'Settings', href: '#', icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="flex w-64 flex-col border-r border-slate-200 bg-white">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-slate-200 bg-slate-900">
        <div className="flex items-center gap-2 font-bold text-xl text-white tracking-tight">
          <div className="bg-blue-600 p-1.5 rounded-md">
            <Database className="w-5 h-5 text-white" />
          </div>
          GeoMine AI
        </div>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto">
        <nav className="flex-1 space-y-1 px-3 py-4">
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
            Core Workflows
          </div>
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600',
                  'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors'
                )}
              >
                <item.icon
                  className={cn(
                    isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-blue-600',
                    'mr-3 h-5 w-5 flex-shrink-0 transition-colors'
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
          
          <div className="mt-8 mb-2">
            <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 px-3">
              System Admin
            </div>
            {systemNav.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="group flex items-center rounded-md px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
              >
                <item.icon
                  className="mr-3 h-5 w-5 flex-shrink-0 text-slate-400 group-hover:text-blue-600 transition-colors"
                  aria-hidden="true"
                />
                {item.name}
              </a>
            ))}
          </div>
        </nav>
      </div>
      <div className="flex flex-shrink-0 border-t border-slate-200 p-4 bg-slate-50">
        <a href="#" className="group block w-full flex-shrink-0">
          <div className="flex items-center">
            <div>
              <div className="inline-block h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold">
                AD
              </div>
            </div>
            <div className="ml-3">
              <p className="text-sm font-medium text-slate-700 group-hover:text-slate-900">Admin Officer</p>
              <p className="text-xs font-medium text-slate-500 group-hover:text-slate-700">CMPDI Operations</p>
            </div>
          </div>
        </a>
      </div>
    </div>
  );
}
