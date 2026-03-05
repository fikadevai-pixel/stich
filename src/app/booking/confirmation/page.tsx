import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';

export default function ConfirmationPage() {
  return (
    <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
      <div className="layout-container flex h-full grow flex-col">
        <div className="flex flex-1 justify-center py-5 px-4 md:px-10 lg:px-40">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-4 md:px-10 py-4 mb-6">
              <div className="flex items-center gap-4">
                <div className="text-primary size-8">
                  <span className="material-symbols-outlined text-4xl">confirmation_number</span>
                </div>
                <h2 className="text-slate-900 dark:text-white text-xl font-bold leading-tight tracking-tight">Ticket Confirmation</h2>
              </div>
              <Button variant="outline" className="h-10 px-4 gap-2 text-sm font-bold bg-primary/10 text-primary border-none">
                <span className="material-symbols-outlined text-lg">share</span>
                <span>Share</span>
              </Button>
            </header>

            <div className="flex flex-col px-4 py-8 items-center text-center gap-6">
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                <span className="material-symbols-outlined text-5xl">check_circle</span>
              </div>
              <div className="flex flex-col gap-2 max-w-[600px]">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Payment Successful!</h1>
                <p className="text-slate-600 dark:text-slate-400 text-lg">Your reservation is confirmed. We&apos;ve sent a copy to your email.</p>
                <div className="mt-2 inline-flex items-center justify-center gap-2 bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-full self-center">
                  <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Reservation Code:</span>
                  <span className="text-sm font-bold text-primary">RES-847392</span>
                </div>
              </div>
            </div>

            <div className="px-4 py-6">
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-primary">info</span>
                Reservation Summary
              </h2>
              <Card>
                <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200 dark:divide-slate-800">
                  <div className="p-6">
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase mb-1">Site</p>
                    <p className="text-slate-900 dark:text-white font-bold">Grand Canyon National Park</p>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase mb-1">Travelers</p>
                    <p className="text-slate-900 dark:text-white font-bold">1 Adult (Jane Doe)</p>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase mb-1">Visit Date</p>
                    <p className="text-slate-900 dark:text-white font-bold">October 24, 2023</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="px-4 py-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/booking/ticket">
                <Button variant="primary" size="xl" className="w-full sm:w-auto gap-2 rounded-full shadow-lg shadow-primary/25">
                  <span className="material-symbols-outlined">confirmation_number</span>
                  View Digital Tickets
                </Button>
              </Link>
              <Link href="/">
                <Button variant="secondary" size="xl" className="w-full sm:w-auto rounded-full">
                  Return to Home
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
