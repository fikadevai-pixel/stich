import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

const transactions = [
  { date: '2023-11-24 09:12', entity: 'Inca Rail Tours', id: '#TR-9821', site: 'Machu Picchu Entrance', amount: 'S/ 450.00', method: 'Izipay', status: 'Paid' },
  { date: '2023-11-24 10:45', entity: 'Maria Gomez', id: 'Direct Customer', site: 'Sacsayhuaman Park', amount: 'S/ 70.00', method: 'Yape', status: 'Paid' },
  { date: '2023-11-24 11:30', entity: 'Andean Travels SA', id: '#TR-7654', site: 'Cusco City Pass', amount: 'S/ 1,200.00', method: 'Bank Transfer', status: 'Pending' },
  { date: '2023-11-24 12:15', entity: 'John Doe', id: 'Direct Customer', site: 'Machu Picchu Entrance', amount: 'S/ 152.00', method: 'Cash', status: 'Refunded' },
];

export default function AccountingPage() {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display">
      <aside className="w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 rounded-full bg-primary flex items-center justify-center text-white">
            <span className="material-symbols-outlined">payments</span>
          </div>
          <h1 className="text-lg font-bold">TouristPass</h1>
        </div>
        <nav className="flex-1 px-4 py-2 space-y-1">
          <a className="flex items-center gap-3 px-3 py-3 rounded text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors" href="/admin">
            <span className="material-symbols-outlined">dashboard</span>
            <span className="text-sm font-semibold">Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-3 py-3 rounded bg-primary text-white transition-colors" href="#">
            <span className="material-symbols-outlined">account_balance_wallet</span>
            <span className="text-sm font-semibold">Accounting</span>
          </a>
        </nav>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-10">
          <h2 className="text-xl font-bold">Accounting Module</h2>
          <div className="flex items-center gap-4">
            <Button variant="primary" size="md" className="gap-2 rounded-full">
              <span className="material-symbols-outlined text-sm">download</span>
              Export Report
            </Button>
          </div>
        </header>

        <div className="p-8 space-y-8">
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-100 text-green-600 rounded">
                  <span className="material-symbols-outlined">trending_up</span>
                </div>
                <span className="text-slate-500 font-bold text-sm uppercase tracking-wider">Total Revenue</span>
              </div>
              <div className="flex items-baseline gap-2">
                <h4 className="text-3xl font-black">S/ 128,450.00</h4>
                <span className="text-green-500 text-sm font-bold">+12%</span>
              </div>
            </Card>
            <Card className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-red-100 text-red-600 rounded">
                  <span className="material-symbols-outlined">keyboard_return</span>
                </div>
                <span className="text-slate-500 font-bold text-sm uppercase tracking-wider">Total Refunds</span>
              </div>
              <div className="flex items-baseline gap-2">
                <h4 className="text-3xl font-black">S/ 4,210.50</h4>
              </div>
            </Card>
            <Card className="p-6 ring-2 ring-primary/20">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 text-primary rounded">
                  <span className="material-symbols-outlined">account_balance</span>
                </div>
                <span className="text-slate-500 font-bold text-sm uppercase tracking-wider">Net Profit</span>
              </div>
              <h4 className="text-3xl font-black text-primary">S/ 124,239.50</h4>
            </Card>
          </section>

          <Card>
            <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-xl font-bold">Detailed Sales Records</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 dark:bg-slate-800/50">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Date</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Customer / Company</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Site</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Amount</th>
                    <th className="px-6 py-4 text-xs font-bold uppercase text-slate-500">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {transactions.map((t, i) => (
                    <tr key={i}>
                      <td className="px-6 py-4 text-sm font-medium">{t.date}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-bold">{t.entity}</div>
                        <div className="text-xs text-slate-400">{t.id}</div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge variant="primary">{t.site}</Badge>
                      </td>
                      <td className="px-6 py-4 font-bold">{t.amount}</td>
                      <td className="px-6 py-4">
                        <Badge variant={t.status === 'Paid' ? 'success' : t.status === 'Pending' ? 'warning' : 'error'}>
                          {t.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
