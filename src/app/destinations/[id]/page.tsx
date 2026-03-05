'use client';

import React, { useState } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

export default function DestinationDetails() {
  const [adultTickets, setAdultTickets] = useState(2);
  const [childTickets, setChildTickets] = useState(0);

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-6 lg:px-40 py-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-4 text-primary">
          <div className="size-8 flex items-center justify-center bg-primary/10 rounded-lg">
            <span className="material-symbols-outlined text-primary">mountain_flag</span>
          </div>
          <h2 className="text-slate-900 dark:text-slate-100 text-xl font-bold leading-tight tracking-tight">Machu Picchu</h2>
        </div>
        <div className="flex flex-1 justify-end gap-4 items-center">
          <div className="flex gap-2">
            <button className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary transition-all">
              <span className="material-symbols-outlined text-[20px]">favorite</span>
            </button>
            <button className="flex size-10 cursor-pointer items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-primary/10 hover:text-primary transition-all">
              <span className="material-symbols-outlined text-[20px]">share</span>
            </button>
          </div>
          <div className="bg-center bg-no-repeat aspect-square bg-cover rounded-full size-10 ring-2 ring-primary/20" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBzL-HOM-4Spa40b_pKgIRchVJAYzA6OC3t9W-3GdaTKoVDn3NeQ98NoTo7rDufWXell-yFZVqr-RHbxQNI6N39QAmhSPLWa-kFedKGoXSkBjI4aQYjo5NHdpEQLtsOxLp3Zmfv_9zFn8DB1wa47a4_-9wAcuTgW-_RGOkpEo9RFg4BVqu0j4O8mcgQilxLNmLBm0rEKvZoqysy4IGL-Dh-byE0hqEX6OSofii-R53XzkPXYOTnz69WQTMVA93dhbGy-6EM8WWgV80")'}}></div>
        </div>
      </header>

      <main className="px-6 lg:px-40 py-6">
        <nav className="flex flex-wrap gap-2 mb-6 items-center">
          <Link href="/" className="text-primary hover:underline text-sm font-medium">Destinations</Link>
          <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
          <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Machu Picchu</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="grid grid-cols-4 grid-rows-2 gap-3 h-[400px] lg:h-[500px] w-full">
              <div className="col-span-3 row-span-2 rounded-xl overflow-hidden shadow-sm relative group">
                <div className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-105" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAFzqNtkAwijARH_Vj_cPPLrpFSI7zkgiinDt3tM66IQ2tkDSyqUQEjHk-TjSWLnm8C9h0rwM3vMTT8DKieHdQ2PD9sR00B1ZzUbRFOSJ7ZcTcrOY-Q80QsuB8DBydTK6w3VcxAcPiMZz3Jr_TJc77fXMFBoOwsMZKEEPeM14ue6ElG_HUJMLv2nk0Gkg78ppzs9os3-pVKN_DOyj1OzW61g3AQ4ryzmO1GaN8KmmzhKVRo_2UaJaAnnk7l7u9Rxz6RFxAiFoZ3p9Q")'}}></div>
              </div>
              <div className="col-span-1 row-span-1 rounded-xl overflow-hidden shadow-sm relative group">
                <div className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuAcIvsHm3KN7ajJ4k-tDe1Iq7FoaSojWd62PoW_P5fC0cio3rjYLxYVsSKzTr37AST4vfpkzjxAjMA8h6JLGaWKQ1gxE8iXt9_nyBi7Ye7r7hnNZvbg83eTYYBZ4N_UlQbT-vYcb6FyM6drgBekalG47Bn_4MfeRbqA7NWoJaJsXqTlPOvnfb5yZ4Z8U_ixQxei7zWwO-K_mLd4n2Xelo5idihtNdK14EfF86nh3hQrxe5z4g4c5upkYKsC9WuBaC42gqhz5I5IQMo")'}}></div>
              </div>
              <div className="col-span-1 row-span-1 rounded-xl overflow-hidden shadow-sm relative group">
                <div className="absolute inset-0 bg-center bg-cover transition-transform duration-500 group-hover:scale-110" style={{backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBS92-JNkAIEKSVJ356zwkkNmC0q6UrjrGhxtHQIO3smZJ2ilmgZ05PwRK1PjwJduh76MBIrOZTqLikvhImZFOuuQjqS8w1p5YMvWRe8d0AqyddTFiL-Py-YiK0aOjajKR5FmOO3C6b1e_47leKQ65Ete6_duBY6zaHbIgpjW-QzVvl04JH8L_oKniuQbZx_r5xjm7Z4mJzE0eL4cJEshr7k037F1hK_Vl5qT9U_xrNbHyzsLbYBGU2MQwNgRJdrD4NAmoC1QV03mo")'}}></div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h1 className="text-slate-900 dark:text-slate-100 text-4xl font-extrabold leading-tight tracking-tight">Machu Picchu</h1>
                <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                  <span className="material-symbols-outlined text-sm">location_on</span>
                  <p className="text-base font-medium">Cusco, Peru</p>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800/50 p-6 rounded-xl border border-slate-200 dark:border-slate-800">
                <h3 className="text-lg font-bold mb-3">About this experience</h3>
                <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                  Experience the awe-inspiring 15th-century Incan citadel set high in the Andes Mountains. Known for its sophisticated dry-stone walls that fuse huge blocks without the use of mortar, intriguing buildings that play on astronomical alignments, and panoramic views. This UNESCO World Heritage site stands as a testament to the Inca Empire&apos;s architectural and engineering brilliance.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <div className="size-10 flex items-center justify-center bg-white dark:bg-slate-700 rounded-full text-primary shadow-sm">
                    <span className="material-symbols-outlined">schedule</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Duration</p>
                    <p className="text-sm font-semibold">4 - 6 Hours</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-800">
                  <div className="size-10 flex items-center justify-center bg-white dark:bg-slate-700 rounded-full text-primary shadow-sm">
                    <span className="material-symbols-outlined">translate</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Languages</p>
                    <p className="text-sm font-semibold">English, Spanish</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="sticky top-24 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden">
              <div className="p-6 border-b border-slate-100 dark:border-slate-800">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary">confirmation_number</span>
                  Select Your Tickets
                </h2>
              </div>
              <div className="p-6 flex flex-col gap-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wide">Select Visit Date</label>
                  <div className="relative group">
                    <input className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-xl px-4 py-3 text-sm font-semibold cursor-pointer focus:ring-2 focus:ring-primary" readOnly type="text" value="Oct 24, 2023"/>
                    <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">calendar_month</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">Ticket Categories</label>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <div>
                      <p className="font-bold text-sm">Adult (General)</p>
                      <p className="text-xs text-primary font-bold">$45.00</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setAdultTickets(Math.max(0, adultTickets - 1))}
                        className="size-8 rounded-full bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">remove</span>
                      </button>
                      <span className="font-bold text-sm w-4 text-center">{adultTickets}</span>
                      <button
                        onClick={() => setAdultTickets(adultTickets + 1)}
                        className="size-8 rounded-full bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">add</span>
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                    <div>
                      <p className="font-bold text-sm">Child (General)</p>
                      <p className="text-xs text-slate-500 mb-1">Age 5-17</p>
                      <p className="text-xs text-primary font-bold">$25.00</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => setChildTickets(Math.max(0, childTickets - 1))}
                        className="size-8 rounded-full bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center text-slate-400"
                      >
                        <span className="material-symbols-outlined text-lg">remove</span>
                      </button>
                      <span className="font-bold text-sm w-4 text-center">{childTickets}</span>
                      <button
                        onClick={() => setChildTickets(childTickets + 1)}
                        className="size-8 rounded-full bg-white dark:bg-slate-700 shadow-sm flex items-center justify-center text-slate-400 hover:text-primary transition-colors"
                      >
                        <span className="material-symbols-outlined text-lg">add</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex justify-between items-end mb-4">
                    <span className="text-sm font-medium text-slate-500">Total Price</span>
                    <span className="text-3xl font-black text-slate-900 dark:text-slate-100 tracking-tight">
                      ${(adultTickets * 45 + childTickets * 25).toFixed(2)}
                    </span>
                  </div>
                  <Link href="/booking/info">
                    <Button variant="primary" size="xl" className="w-full flex items-center justify-center gap-2 group">
                      Continue
                      <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform">arrow_forward</span>
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
