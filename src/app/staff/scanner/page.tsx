import React from 'react';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';

export default function StaffScanner() {
  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-display">
      {/* Top Navigation Header */}
      <header className="flex items-center bg-white dark:bg-slate-900 p-4 border-b border-slate-200 dark:border-slate-800 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-primary">qr_code_scanner</span>
          <h1 className="text-lg font-bold tracking-tight">Staff Scanner</h1>
        </div>
        <div className="ml-auto flex gap-4">
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">history</span>
          </button>
          <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col">
        {/* Camera Viewport Section */}
        <div className="relative w-full aspect-[4/5] bg-slate-900 overflow-hidden">
          {/* Simulated Camera Feed */}
          <div className="absolute inset-0 bg-gradient-to-br from-slate-800 to-slate-950 flex items-center justify-center overflow-hidden">
            <div className="opacity-20 flex flex-wrap gap-4 items-center justify-center p-12">
              <div className="w-full h-full bg-[radial-gradient(circle,rgba(48,140,232,0.1)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
            </div>
          </div>

          {/* Scanner Overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="relative w-64 h-64 border-2 border-primary rounded-xl flex items-center justify-center">
              {/* Corner Indicators */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-lg -translate-x-1 -translate-y-1"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-lg translate-x-1 -translate-y-1"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-lg -translate-x-1 translate-y-1"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-lg translate-x-1 translate-y-1"></div>
              {/* Scanning Animation Line */}
              <div className="absolute top-1/2 left-0 w-full h-0.5 bg-primary/50 shadow-[0_0_15px_rgba(48,140,232,0.8)]"></div>
            </div>
            <div className="mt-8 text-center px-6">
              <p className="text-white font-medium text-sm bg-black/40 backdrop-blur-md px-4 py-2 rounded-full">
                Position the QR or Barcode within the frame.
              </p>
            </div>
          </div>

          <div className="absolute top-4 right-4 flex flex-col gap-3">
            <button className="bg-black/40 backdrop-blur-md p-3 rounded-full text-white border border-white/10">
              <span className="material-symbols-outlined">flashlight_on</span>
            </button>
            <button className="bg-black/40 backdrop-blur-md p-3 rounded-full text-white border border-white/10">
              <span className="material-symbols-outlined">flip_camera_ios</span>
            </button>
          </div>
        </div>

        {/* Success Result Popup */}
        <div className="px-4 -mt-10 relative z-10">
          <Card className="p-6 shadow-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-green-600 text-4xl font-bold">check_circle</span>
              </div>
              <div>
                <span className="text-green-600 font-bold text-xs tracking-widest uppercase">Valid Ticket</span>
                <h2 className="text-xl font-bold">Jane Doe</h2>
                <p className="text-slate-500 dark:text-slate-400 text-sm">Site: Machu Picchu</p>
              </div>
            </div>
            <div className="bg-green-600 text-white py-3 rounded-lg text-center font-bold tracking-tight">
              VALID - MARKED AS USED
            </div>
          </Card>
        </div>

        {/* Recently Scanned */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold tracking-tight">Recently Scanned</h3>
            <button className="text-primary text-sm font-semibold">View All</button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-lg border border-red-200 dark:border-red-900/30">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-full">
                  <span className="material-symbols-outlined text-red-600">warning</span>
                </div>
                <div>
                  <p className="font-bold text-sm">John Smith</p>
                  <p className="text-xs text-slate-500">Sacred Valley • 2m ago</p>
                </div>
              </div>
              <Badge variant="error">Already Used</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 rounded-lg border border-slate-100 dark:border-slate-800">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-full">
                  <span className="material-symbols-outlined text-slate-500">person</span>
                </div>
                <div>
                  <p className="font-bold text-sm">Michael Ross</p>
                  <p className="text-xs text-slate-500">Inca Trail • 15m ago</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-300">chevron_right</span>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Navigation Bar */}
      <nav className="flex gap-2 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 pb-4 pt-2 sticky bottom-0">
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-primary" href="#">
          <span className="material-symbols-outlined">qr_code_scanner</span>
          <p className="text-[10px] font-bold">Scan</p>
        </a>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-500 dark:text-slate-400" href="#">
          <span className="material-symbols-outlined">receipt_long</span>
          <p className="text-[10px] font-medium">Logs</p>
        </a>
        <a className="flex flex-1 flex-col items-center justify-end gap-1 text-slate-500 dark:text-slate-400" href="#">
          <span className="material-symbols-outlined">group</span>
          <p className="text-[10px] font-medium">Staff</p>
        </a>
      </nav>
    </div>
  );
}
