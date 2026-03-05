'use client';

import React from 'react';
import { Button } from '@/components/ui/Button';

export default function TicketPage() {
  const handlePrint = () => {
    if (typeof window !== 'undefined') {
      window.print();
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen p-4 md:p-12 flex flex-col items-center">
      {/* Top Navigation Bar */}
      <div className="w-full max-w-5xl mb-8 no-print">
        <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-6 py-4 bg-white dark:bg-slate-900 rounded-t-xl">
          <div className="flex items-center gap-4 text-primary">
            <div className="size-6">
              <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path clipRule="evenodd" d="M12.0799 24L4 19.2479L9.95537 8.75216L18.04 13.4961L18.0446 4H29.9554L29.96 13.4961L38.0446 8.75216L44 19.2479L35.92 24L44 28.7521L38.0446 39.2479L29.96 34.5039L29.9554 44H18.0446L18.04 34.5039L9.95537 39.2479L4 28.7521L12.0799 24Z" fill="currentColor" fillRule="evenodd"></path>
              </svg>
            </div>
            <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-[-0.015em]">TouristPass</h2>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" className="bg-primary/10 text-primary px-4 gap-2 text-sm font-bold">
              <span className="material-symbols-outlined">download</span>
              Download PDF
            </Button>
            <Button variant="primary" onClick={handlePrint} className="px-4 gap-2 text-sm font-bold">
              <span className="material-symbols-outlined">print</span>
              Print Ticket
            </Button>
          </div>
        </header>
      </div>

      {/* Ticket Main Container */}
      <div className="ticket-container w-full max-w-5xl bg-white dark:bg-slate-900 rounded-xl shadow-2xl overflow-hidden relative border border-slate-200 dark:border-slate-800 anti-copy-pattern">
        {/* Hologram Element */}
        <div className="absolute -top-10 -left-10 w-32 h-32 hologram rounded-full pointer-events-none"></div>

        <div className="flex flex-col md:flex-row min-h-[400px]">
          {/* Left Section: Visitor Info */}
          <div className="flex-1 p-8 border-b md:border-b-0 md:border-r border-dashed border-slate-300 dark:border-slate-700">
            <div className="mb-8 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">account_circle</span>
              <h3 className="text-slate-900 dark:text-slate-100 text-xl font-bold">Visitor Information</h3>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Full Name</p>
                <p className="text-slate-900 dark:text-slate-100 text-lg font-semibold">Jane Doe</p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Nationality</p>
                  <p className="text-slate-900 dark:text-slate-100 text-base font-medium">USA</p>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Document</p>
                  <p className="text-slate-900 dark:text-slate-100 text-base font-medium">P-123456</p>
                </div>
              </div>
            </div>
            <div className="mt-12 pt-6 border-t border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="material-symbols-outlined text-sm">info</span>
                <p className="text-[10px] leading-tight">Please present a valid ID matching the information above at the entrance.</p>
              </div>
            </div>
          </div>

          {/* Center Section: Security & Codes */}
          <div className="w-full md:w-80 p-8 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/50 border-b md:border-b-0 md:border-r border-dashed border-slate-300 dark:border-slate-700">
            <div className="bg-white p-4 rounded-xl shadow-sm mb-6 border border-slate-200">
              <div className="w-40 h-40 flex items-center justify-center bg-white relative">
                <img alt="QR Code" className="w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApEMAwV4GT4iAAatAhWVuJlbIz2-P5AgdGIxpP7fQrvUcTuK1VNaHamEx4hNSYqOATANdp9JVVtHzVQF8Kzd9Wi1YIJZbCJFd7kOiP0X70hUARlZAC-5YoFYPSFrBSWQ4_3UQWBNQmeBDzTHymUlcOrUsfZ6YGyCgTEsniad5hJ-rrbj-jpQ2euGEOj7JhzanTYmiDpYAW_INY43zdsOoc5yzgkGjbsyvvetitL4mDr52m7KbD2hEOcDePT07Vbq3QwnkKqeqdze0" />
              </div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-[2px] items-center mb-1">
                {Array.from({length: 15}).map((_, i) => (
                  <div key={i} className={`h-10 bg-black dark:bg-white ${i % 3 === 0 ? 'w-[3px]' : 'w-[1px]'}`}></div>
                ))}
              </div>
              <p className="text-slate-900 dark:text-slate-100 font-mono text-sm font-bold tracking-widest">TKT-009847</p>
              <span className="px-3 py-1 bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 text-[10px] font-black uppercase rounded-full tracking-tighter border border-green-200 dark:border-green-800">Verified Ticket</span>
            </div>
          </div>

          {/* Right Section: Stub */}
          <div className="w-full md:w-72 p-8 relative overflow-hidden flex flex-col justify-between">
            <div className="hidden md:block absolute left-0 top-0 bottom-0 border-l-2 border-dashed border-slate-300 dark:border-slate-700"></div>
            <div>
              <div className="flex items-center gap-2 mb-6 text-primary">
                 <span className="material-symbols-outlined text-sm font-bold">confirmation_number</span>
                 <h4 className="text-slate-900 dark:text-slate-100 font-bold text-sm">TouristPass</h4>
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Destination</p>
                  <h2 className="text-slate-900 dark:text-slate-100 text-2xl font-black leading-tight">Machu Picchu</h2>
                </div>
                <div>
                  <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Entry Date</p>
                  <p className="text-slate-900 dark:text-slate-100 text-lg font-bold">Oct 24, 2023</p>
                </div>
              </div>
            </div>
            <div className="mt-8">
              <div className="bg-primary/5 dark:bg-primary/10 p-4 rounded-xl border border-primary/20">
                <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-wider">Total Price</p>
                <p className="text-primary text-2xl font-black">$45.00</p>
              </div>
              <p className="text-[9px] text-slate-400 mt-4 text-center italic uppercase font-bold tracking-widest">Tear-off stub</p>
            </div>
          </div>
        </div>
      </div>

      {/* Instructions Footer */}
      <div className="w-full max-w-5xl mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 no-print">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-4">
          <span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">qr_code_scanner</span>
          <div>
            <h5 className="text-slate-900 dark:text-slate-100 font-bold mb-1">Easy Entry</h5>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Have your QR code ready at the gate for scanning.</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-4">
          <span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">id_card</span>
          <div>
            <h5 className="text-slate-900 dark:text-slate-100 font-bold mb-1">ID Required</h5>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Tickets are non-transferable and require matching ID.</p>
          </div>
        </div>
        <div className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-200 dark:border-slate-800 flex items-start gap-4">
          <span className="material-symbols-outlined text-primary p-2 bg-primary/10 rounded-lg">print</span>
          <div>
            <h5 className="text-slate-900 dark:text-slate-100 font-bold mb-1">Print Policy</h5>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Digital copies are accepted, but high-quality prints are preferred.</p>
          </div>
        </div>
      </div>
      <footer className="mt-12 mb-8 text-center no-print">
        <p className="text-slate-400 text-xs">© 2023 TouristPass Inc. All security features protected by international copyright law.</p>
      </footer>

      <style jsx global>{`
        @media print {
          .no-print { display: none !important; }
          body { background-color: white !important; padding: 0 !important; }
          .ticket-container { box-shadow: none !important; border: 1px solid #e2e8f0 !important; width: 100% !important; max-width: none !important; }
        }
      `}</style>
    </div>
  );
}
