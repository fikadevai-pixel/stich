import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

const attendance = [
  { name: 'John Doe', initials: 'JD', entry: '08:00 AM', lunch: '12:00 PM - 01:00 PM', exit: '05:00 PM', status: null },
  { name: 'Jane Smith', initials: 'JS', entry: '08:15 AM', lunch: '12:30 PM - 01:30 PM', exit: 'Expected 05:15 PM', status: 'Late' },
  { name: 'Alex Johnson', initials: 'AJ', entry: '07:55 AM', lunch: '11:45 AM - 12:45 PM', exit: 'Expected 04:55 PM', status: null },
];

export default function AttendancePage() {
  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark font-display">
      <aside className="w-72 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col fixed h-full transition-colors duration-300">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 rounded bg-primary flex items-center justify-center text-white">
            <span className="material-symbols-outlined">qr_code_2</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">ClockIn Pro</h1>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-2">
          <a href="/admin" className="flex items-center gap-3 px-4 py-3 rounded text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="font-medium">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded bg-primary/10 text-primary cursor-pointer border-l-4 border-primary">
            <span className="material-symbols-outlined">history</span>
            <span className="font-medium">Attendance</span>
          </a>
        </nav>
      </aside>

      <main className="flex-1 ml-72 p-8">
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black tracking-tight">Attendance Management</h2>
            <p className="text-slate-500 mt-1">Real-time employee monitoring and report generation</p>
          </div>
          <Button variant="primary" size="lg" className="gap-2">
            <span className="material-symbols-outlined">qr_code_scanner</span>
            <span>Generate QR Code</span>
          </Button>
        </header>

        <div className="grid grid-cols-12 gap-8">
          <div className="col-span-12 lg:col-span-8 space-y-6">
            <Card className="overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
                <h3 className="text-xl font-bold">Daily Attendance Log</h3>
                <Badge variant="success">Live Updates</Badge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800/50">
                    <tr>
                      <th className="px-6 py-4 text-sm font-semibold text-slate-500 uppercase">Employee</th>
                      <th className="px-6 py-4 text-sm font-semibold text-slate-500 uppercase">Entry</th>
                      <th className="px-6 py-4 text-sm font-semibold text-slate-500 uppercase">Lunch (S/E)</th>
                      <th className="px-6 py-4 text-sm font-semibold text-slate-500 uppercase">Exit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {attendance.map((emp) => (
                      <tr key={emp.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs">{emp.initials}</div>
                            <span className="font-semibold">{emp.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          {emp.entry} {emp.status === 'Late' && <span className="text-red-500 text-xs ml-1">(Late)</span>}
                        </td>
                        <td className="px-6 py-4 text-sm">{emp.lunch}</td>
                        <td className="px-6 py-4 text-sm text-slate-400 italic">{emp.exit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          <div className="col-span-12 lg:col-span-4 space-y-6">
            <h3 className="text-xl font-bold px-2">Active QR ID Card Preview</h3>
            <div className="relative group">
              <div className="absolute inset-0 bg-primary/10 rounded-xl blur-xl group-hover:bg-primary/20 transition-all"></div>
              <div className="relative bg-gradient-to-br from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 p-8 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg aspect-[2/3] flex flex-col items-center justify-between overflow-hidden">
                <div className="w-full flex justify-between items-start z-10">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400">Employee Pass</h4>
                    <p className="text-sm font-bold text-primary">ClockIn Pro System</p>
                  </div>
                  <div className="size-10 rounded bg-slate-100 dark:bg-slate-700 flex items-center justify-center">
                    <span className="material-symbols-outlined text-slate-400">contactless</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-4 z-10 text-center">
                  <div className="size-32 rounded-full border-4 border-white dark:border-slate-700 shadow-md overflow-hidden bg-slate-100">
                    <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV4-E3scO9TYe2sol2oDXBi0x3S3eUtF5jxl7RQMMPoW_oViUSKuRRBaKb2r77NzzFwNT_1lC5IduGtavrv6eqW8nUEO_qTk2QwCACqYaXOEImejUYKe_Wt6N6n3jeqcLA9zo5OxqX16DNxnam1VgdiExTXp0oD0tPMdNOUfpiwtq0igRHkVO_clzof8wR51A_q98gI7skj9__lF_jkanaZGe-efqX6oC8YoN64QbOO_W8G3eVpwuH_z1OgIDEjiqM88Fg2-4V7WA" />
                  </div>
                  <h5 className="text-2xl font-black">John Doe</h5>
                  <p className="text-primary font-bold text-sm tracking-wider">EMP-902</p>
                  <p className="text-slate-500 text-xs mt-1 uppercase font-semibold">Software Engineer</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-inner z-10 border border-slate-100">
                  <div className="size-24 bg-slate-900 rounded flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-5xl">qr_code_2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
