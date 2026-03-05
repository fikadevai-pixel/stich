'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';

export default function PaymentPage() {
  const [method, setMethod] = useState<'card' | 'qr'>('card');

  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-slate-100 min-h-screen">
      <div className="layout-container flex h-full grow flex-col">
        <div className="px-4 lg:px-40 flex flex-1 justify-center py-5">
          <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
            <header className="flex items-center justify-between whitespace-nowrap border-b border-solid border-slate-200 dark:border-slate-800 px-4 py-3">
              <div className="flex items-center gap-4">
                <div className="text-primary size-8">
                  <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                    <path d="M44 11.2727C44 14.0109 39.8386 16.3957 33.69 17.6364C39.8386 18.877 44 21.2618 44 24C44 26.7382 39.8386 29.123 33.69 30.3636C39.8386 31.6043 44 33.9891 44 36.7273C44 40.7439 35.0457 44 24 44C12.9543 44 4 40.7439 4 36.7273C4 33.9891 8.16144 31.6043 14.31 30.3636C8.16144 29.123 4 26.7382 4 24C4 21.2618 8.16144 18.877 14.31 17.6364C8.16144 16.3957 4 14.0109 4 11.2727C4 7.25611 12.9543 4 24 4C35.0457 4 44 7.25611 44 11.2727Z" fill="currentColor"></path>
                  </svg>
                </div>
                <h2 className="text-slate-900 dark:text-slate-100 text-lg font-bold leading-tight tracking-tight">Machu Picchu Tours</h2>
              </div>
              <Button variant="outline" className="h-10 px-4 gap-2 text-sm font-bold bg-primary/10 text-primary border-none">
                <span className="material-symbols-outlined text-[20px]">lock</span>
                <span className="hidden sm:inline">Secure Checkout</span>
              </Button>
            </header>

            <div className="flex flex-wrap gap-2 p-4 items-center">
              <span className="text-slate-500 dark:text-slate-400 text-sm font-medium">Details</span>
              <span className="material-symbols-outlined text-slate-400 text-sm">chevron_right</span>
              <span className="text-primary text-sm font-bold">Payment</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 p-4">
              <div className="lg:col-span-2 flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                  <h1 className="text-slate-900 dark:text-slate-100 text-3xl font-bold leading-tight">Complete Your Payment</h1>
                  <p className="text-slate-500 dark:text-slate-400 text-base">Choose your preferred payment method to finalize your booking.</p>
                </div>

                <Card>
                  <div className="flex border-b border-slate-200 dark:border-slate-800">
                    <button
                      onClick={() => setMethod('card')}
                      className={`flex-1 py-4 text-sm font-bold border-b-2 transition-all ${method === 'card' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    >
                      Izipay Card
                    </button>
                    <button
                      onClick={() => setMethod('qr')}
                      className={`flex-1 py-4 text-sm font-bold border-b-2 transition-all ${method === 'qr' ? 'border-primary text-primary bg-primary/5' : 'border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
                    >
                      Yape / Plin QR
                    </button>
                  </div>

                  {method === 'card' ? (
                    <div className="p-6 flex flex-col gap-4">
                      <Input label="Cardholder Name" placeholder="John Doe" />
                      <Input label="Card Number" placeholder="0000 0000 0000 0000" icon="credit_card" />
                      <div className="grid grid-cols-2 gap-4">
                        <Input label="Expiry Date" placeholder="MM/YY" />
                        <Input label="CVV" placeholder="123" />
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <span className="material-symbols-outlined text-green-500 text-sm">verified_user</span>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Your payment information is encrypted and secure with Izipay.</p>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 flex flex-col items-center justify-center gap-4 text-center">
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">Scan to pay with Yape or Plin</p>
                      <div className="size-48 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center border-2 border-dashed border-slate-300 dark:border-slate-700 relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
                        <div className="z-10 bg-white p-2 rounded-lg">
                          <div className="size-32 bg-slate-900 flex flex-wrap p-1">
                            <div className="w-1/2 h-1/2 bg-white border-4 border-slate-900"></div>
                            <div className="w-1/2 h-1/2 bg-slate-900"></div>
                            <div className="w-1/2 h-1/2 bg-slate-900"></div>
                            <div className="w-1/2 h-1/2 bg-white border-4 border-slate-900"></div>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">Open your banking app, select &quot;Scan QR&quot; and point your camera at this code.</p>
                    </div>
                  )}
                </Card>
              </div>

              <aside className="flex flex-col gap-4">
                <Card className="sticky top-4">
                  <h3 className="text-slate-900 dark:text-slate-100 text-lg font-bold p-4 border-b border-slate-200 dark:border-slate-800">Payment Summary</h3>
                  <CardContent className="p-4 flex flex-col gap-4">
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary">location_on</span>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">Site</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">Machu Picchu Citadel</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-primary">group</span>
                      <div>
                        <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold tracking-wider">Travelers</p>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">2 Adults</p>
                      </div>
                    </div>
                    <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-800">
                      <div className="flex justify-between items-center">
                        <p className="text-base font-bold text-slate-900 dark:text-slate-100">Total Amount</p>
                        <p className="text-2xl font-bold text-primary">$120.00</p>
                      </div>
                    </div>
                    <Link href="/booking/confirmation">
                      <Button variant="primary" size="xl" className="w-full rounded-full mt-4 flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all">
                        Pay Now
                        <span className="material-symbols-outlined">arrow_forward</span>
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
