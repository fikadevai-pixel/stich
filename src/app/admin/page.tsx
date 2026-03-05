import React from 'react';
import { Card } from '@/components/ui/Card';

const stats = [
  { label: 'Total Sales', value: '1,284', trend: '+12%', icon: 'shopping_cart', color: 'primary' },
  { label: 'Tickets Used', value: '850', trend: '+5%', icon: 'confirmation_number', color: 'amber-500' },
  { label: 'Pending Approvals', value: '42', trend: '-2%', icon: 'pending_actions', color: 'rose-500' },
  { label: 'Monthly Revenue', value: '$45,200', trend: '+18%', icon: 'payments', color: 'emerald-500' },
];

const performances = [
  { name: 'Eiffel Tower, Paris', visitors: '12,450', trend: '+4.2%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcqnryu0we463LSp3VQzh9UnySmGSuAlxMiYUD4uAg8T5wqX2Dlya6KSwRP_Ba8t6qUf4CyzJ9Tbl8GGJ5ojdH-jyqlMlautTV49HuOv8N-PRd0QVL9feufFARqeZ1G449mKv5BZCpNimeN7NbjUErZivE-_fEpkHH_ZwODfvykMNnZ_3Iq5w69v3hi_hVT1N9OufAhXMQRJfrU9fah90Qkl-JCY0mJmBN-D0CwITFpHVDek-Sdo7SE5SnORuJJW-Yq8T2uIfjTv8' },
  { name: 'Colosseum, Rome', visitors: '10,120', trend: '+2.1%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAc8SYKsbvWzpGa8M9HYCQZkt0h8y5lX8D43uX1j-zQbIkSQKxrgoUmbr2d3sI6ei09HeKexi3_7SUd4L4SDFyP8cjzzF-6gOvrxY5Z7PMJEfr3yhfJfw1ZPcOclQaBTO_fNrMgXZfBK4R1GuEz_c5Sckq3H5OyOG_FiNohZtOqk-VwFg-3mahW55ooqPmoX--GscZNUmIedmkLjo6lVyb7T4cPkTg32Cn6TE-Cp77H7IAglMLkdqC0ELY_cy2_b1DV_yT9zWDIc0A' },
  { name: 'Louvre, Paris', visitors: '8,940', trend: '-1.4%', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDkwbEFO_yv8v3CtGZcedRKoQn6Yaceh5_zemK2qQ6F7UbJ6MmH1M-q9p_vwNIBJln82wUyaXFeLcCb7LZOnEz3imB3Od9dEUlMzN-3Ozx6DVJTzFDpZkSWABq-8nRA3nu4PYZT2zjq9Pe4l5Sfv4YF3491c0puDgferGPa6TFQ1ADYW0wX2o_j1Z-TThj4o-saKZPhsKe4s900yaHUdKf3XMiUcPr-iErKmzSABdOP_sz81wAKMWDtydKifxrw4z0SlnXgpja-an4' },
];

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-background-light dark:bg-background-dark font-display">
      {/* Sidebar */}
      <aside className="w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col fixed h-full z-50">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined">explore</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">TouristPass</h1>
            <p className="text-xs text-slate-500 font-medium">Admin Console</p>
          </div>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary text-white font-medium transition-all" href="/admin">
            <span className="material-symbols-outlined">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-all" href="#">
            <span className="material-symbols-outlined">corporate_fare</span>
            <span>Company Management</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-all" href="#">
            <span className="material-symbols-outlined">location_on</span>
            <span>Site Management</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-all" href="/admin/accounting">
            <span className="material-symbols-outlined">account_balance</span>
            <span>Accounting</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-all" href="/admin/attendance">
            <span className="material-symbols-outlined">history_toggle_off</span>
            <span>Attendance</span>
          </a>
        </nav>
        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3 p-2">
            <div className="size-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
              <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBrjXs19vb2upI49_dsm8S3CyM9RV1_osUCUsLpPYJZ18dzbZNJnuDRJQ1vDNpRmEjW4MXTvwhO8Z_AbsSnK0INsRgTCgh9btM7LXg0gyOP5twSTBkvjQaKloXn1CXdrrEYnaJ3ZzvwJFt3-HuUqlD3v40D6w5ZPRvsVrUD3jgiPNeGpmmpVAWFGIOhOtubmJVy8LOIaSZH_7HwBqILGUmmDCw045GpeK9zReBjEwPVmzzML-kH4ETDoy_Se-Rur_-HROp8QujeDxA" />
            </div>
            <div className="flex-1 overflow-hidden">
              <p className="text-sm font-semibold truncate">Alex Johnson</p>
              <p className="text-xs text-slate-500 truncate">alex@touristpass.com</p>
            </div>
            <span className="material-symbols-outlined text-slate-400 cursor-pointer">logout</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-72">
        <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40">
          <div>
            <h2 className="text-2xl font-bold">Welcome, Admin</h2>
            <p className="text-sm text-slate-500">Here&apos;s what&apos;s happening with your passes today.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
              <input className="pl-10 pr-4 py-2 bg-slate-100 dark:bg-slate-800 border-none rounded-xl w-64 focus:ring-2 focus:ring-primary text-sm" placeholder="Search data..." type="text"/>
            </div>
            <button className="size-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
            </button>
            <button className="size-10 flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <span className="material-symbols-outlined">settings</span>
            </button>
          </div>
        </header>

        <div className="p-8 space-y-8">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <Card key={stat.label} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`size-12 rounded-xl flex items-center justify-center ${stat.label === 'Total Sales' ? 'bg-primary/10 text-primary' : 'bg-slate-100 dark:bg-slate-800 text-slate-600'}`}>
                    <span className="material-symbols-outlined">{stat.icon}</span>
                  </div>
                  <span className={`text-sm font-bold flex items-center ${stat.trend.startsWith('+') ? 'text-green-500' : 'text-rose-500'}`}>
                    <span className="material-symbols-outlined text-sm mr-1">{stat.trend.startsWith('+') ? 'trending_up' : 'trending_down'}</span>
                    {stat.trend}
                  </span>
                </div>
                <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
              </Card>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-lg font-bold">Monthly Sales Revenue</h3>
                <div className="flex gap-2">
                  <button className="px-4 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">Weekly</button>
                  <button className="px-4 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold">Monthly</button>
                </div>
              </div>
              <div className="h-64 flex items-end gap-4 px-2">
                {[60, 45, 75, 90, 65, 80].map((h, i) => (
                  <div key={i} className={`flex-1 rounded-t-lg relative group transition-all ${i === 3 ? 'bg-primary' : 'bg-slate-100 dark:bg-slate-800'}`} style={{height: `${h}%`}}>
                    {i !== 3 && <div className="absolute inset-0 bg-primary/40 rounded-t-lg scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-300"></div>}
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-xs font-medium text-slate-400">
                {['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'].map(m => <span key={m}>{m}</span>)}
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h3 className="text-lg font-bold mb-6">Site Performance</h3>
              <div className="space-y-6">
                {performances.map(p => (
                  <div key={p.name} className="flex items-center gap-4">
                    <div className="size-12 rounded-xl bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0">
                      <img className="w-full h-full object-cover" src={p.image} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.visitors} visitors</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-bold ${p.trend.startsWith('+') ? 'text-green-500' : 'text-rose-500'}`}>{p.trend}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-8 py-3 rounded-xl border-2 border-slate-100 dark:border-slate-800 text-sm font-bold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">View All Sites</button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
