'use client';

import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

const recentReservations = [
  { id: '#RES-9982', site: 'Machu Picchu Citadel', date: 'Oct 24, 2023', amount: 'S/ 450.00', status: 'Confirmed', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClrLO7lfkAETSESDjQsPrYogFWRb0ir9ANP9bpGz4URJB4bbuJx-PSKiLiJZHa9tM4WE8H-0QGDij1c3DP5QRefwh31WmlwaYWRFNgx_Ji2roAE03KZAWRH_CxbdV5x21d6saf-RTrI_UC3izhBx2g0T6hcjU27pqwffAHgr4LJGK_7QfJprNh4UHAYK1w1oA7y5fAzp4ikjAUdFz2zV5j7fXMCHBcz-zvnyyqmg8DVAL1pxhx8CimoikfRM8GHEaowkzN6yKmo1g' },
  { id: '#RES-9941', site: 'Sacred Valley Pass', date: 'Oct 25, 2023', amount: 'S/ 120.00', status: 'Pending', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAmo3lUTvyLw4RFNr8SFOMNCfscX2uJlsKU__ORFEYhw8dsiXSW8N3xQUaCUCJCbsnoSceyrQCrkGdaR12WrKC1d8GLu2GpN1f0OIUJ3V-s9qVIf6qy206hOptajPoOa1A8UWnk_bEdQsI4P8lsjOCd1Eiojit_S_vL8KPZPAFk9Xyg1e8nFXuK0YFB7UoqfiV6Cgc4A2_D0gu_M1qCdWtlvXfqj5HbpnXHOJI-kupR0E9lDwCTpP-P8TT_M8KL-cfvjk-7jQjqGg4' },
  { id: '#RES-9938', site: 'Museum of Contemporary Art', date: 'Oct 22, 2023', amount: 'S/ 80.00', status: 'Cancelled', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6WRckvqrBDk_HeIyXZ-URxcbF4-Tju8ZGdNoxEJ89X1VwkppsqulzSl9IxADckES5jL7EbAxOpHjxkcJ0RldIL-kS-Lrvv_R8m76OwWjgNZXUVnDkjMWeu7gm2fvvBqYkI7-4c6RV45jzuJTOdo5iNia-l5jcsNCg2mJ5sDyopyLkv0qJN6eJkBhFEKnS452gVcGE0y1uVE4TPwau0mCBT4R9OJz7Gh0GbIIh0_Gd0zwRrFRiwXFeitNHxVoSm1HcnNvsRlSEkQc' },
];

export default function CorporateDashboard() {
  return (
    <div className="flex h-screen overflow-hidden bg-background-light dark:bg-background-dark font-display flex-col lg:flex-row">
      {/* Sidebar - Hidden on mobile, sticky bottom nav on mobile */}
      <aside className="w-72 bg-white dark:bg-slate-900 border-r border-primary/10 flex flex-col hidden lg:flex">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
            <span className="material-symbols-outlined">confirmation_number</span>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">TouristPass</h1>
            <p className="text-xs text-primary font-medium uppercase tracking-wider">Corporate Hub</p>
          </div>
        </div>
        <nav className="flex-1 px-4 py-4 space-y-1">
          <a className="flex items-center gap-3 px-4 py-3 bg-primary text-white rounded-xl" href="#">
            <span className="material-symbols-outlined">grid_view</span>
            <span className="font-medium">Overview</span>
          </a>
          <a className="flex items-center gap-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary rounded-xl transition-colors" href="#">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="font-medium">Buy Tickets</span>
          </a>
        </nav>
      </aside>

      {/* Mobile Header */}
      <header className="lg:hidden sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-4 flex items-center justify-between border-b border-primary/10">
        <div className="flex items-center gap-3">
          <div className="size-10 bg-primary rounded flex items-center justify-center text-white">
            <span className="material-symbols-outlined">map</span>
          </div>
          <div>
            <h1 className="text-lg font-bold leading-none">Inca Tours S.A.</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">Company Account</p>
          </div>
        </div>
        <button className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined">person</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-24 lg:pb-0">
        {/* Desktop Search Header */}
        <header className="hidden lg:flex sticky top-0 z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-primary/10 px-8 py-4 items-center justify-between">
          <div className="flex items-center bg-background-light dark:bg-slate-800 rounded-full px-4 py-2 w-96">
            <span className="material-symbols-outlined text-slate-400">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-slate-400" placeholder="Search reservations..." type="text"/>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold">Inca Tours S.A.</p>
              <p className="text-xs text-slate-500">Corporate Admin</p>
            </div>
            <div className="size-10 rounded-full bg-primary/20"></div>
          </div>
        </header>

        <div className="p-4 lg:p-8 space-y-6 lg:space-y-8">
          {/* Balance Card */}
          <section>
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary to-[#1a6ab5] p-6 text-white shadow-lg shadow-primary/20">
              <div className="relative z-10 flex flex-col gap-4">
                <div className="flex justify-between items-start">
                  <span className="text-sm font-medium opacity-90">Current Account Balance</span>
                  <span className="material-symbols-outlined opacity-80">account_balance_wallet</span>
                </div>
                <div className="space-y-1">
                  <h2 className="text-3xl font-bold">S/ 12,450.00</h2>
                  <p className="text-xs opacity-75">Available for immediate booking</p>
                </div>
                <Button variant="secondary" className="w-full bg-white text-primary font-bold py-3 rounded-full flex items-center justify-center gap-2 active:scale-95 transition-transform">
                  <span className="material-symbols-outlined text-[20px]">add_circle</span>
                  Top Up Account
                </Button>
              </div>
              <div className="absolute -right-10 -top-10 size-40 bg-white/10 rounded-full blur-3xl"></div>
              <div className="absolute -left-10 -bottom-10 size-40 bg-black/10 rounded-full blur-2xl"></div>
            </div>
          </section>

          {/* Metrics Horizontal Scroll on Mobile, Grid on Desktop */}
          <section className="space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-slate-100">Performance Metrics</h3>
            <div className="flex lg:grid lg:grid-cols-2 gap-4 overflow-x-auto lg:overflow-visible hide-scrollbar pb-2 lg:pb-0">
              <div className="flex-none lg:flex-1 w-40 lg:w-full p-4 bg-white dark:bg-slate-800 rounded-xl border border-primary/5 shadow-sm">
                <div className="size-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined">confirmation_number</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Total Tickets</p>
                <p className="text-xl font-bold">1,240</p>
              </div>
              <div className="flex-none lg:flex-1 w-40 lg:w-full p-4 bg-white dark:bg-slate-800 rounded-xl border border-primary/5 shadow-sm">
                <div className="size-10 bg-green-500/10 text-green-600 rounded-lg flex items-center justify-center mb-3">
                  <span className="material-symbols-outlined">calendar_today</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Active Res.</p>
                <p className="text-xl font-bold">45</p>
              </div>
            </div>
          </section>

          {/* Recent Reservations */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 dark:text-slate-100">Recent Reservations</h3>
              <button className="text-primary text-sm font-medium">View All</button>
            </div>
            <div className="space-y-3">
              {recentReservations.map((res) => (
                <div key={res.id} className="flex items-center gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-primary/5 shadow-sm">
                  <div className="size-12 rounded-lg bg-cover bg-center shrink-0" style={{backgroundImage: `url('${res.image}')`}}></div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-bold text-sm truncate">{res.site}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{res.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-sm">{res.amount}</p>
                    <Badge variant={res.status === 'Confirmed' ? 'success' : res.status === 'Pending' ? 'warning' : 'error'}>
                      {res.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Bottom Nav - Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-3 pb-8">
        <div className="flex items-center justify-between max-w-lg mx-auto">
          <a className="flex flex-col items-center gap-1 text-primary" href="#">
            <span className="material-symbols-outlined fill-current">grid_view</span>
            <span className="text-[10px] font-bold">Overview</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500" href="#">
            <span className="material-symbols-outlined">shopping_cart</span>
            <span className="text-[10px] font-medium">Buy</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500" href="#">
            <span className="material-symbols-outlined">calendar_month</span>
            <span className="text-[10px] font-medium">Reservations</span>
          </a>
          <a className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500" href="#">
            <span className="material-symbols-outlined">wallet</span>
            <span className="text-[10px] font-medium">Balance</span>
          </a>
        </div>
      </nav>
    </div>
  );
}
