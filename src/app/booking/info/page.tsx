import React from 'react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import Link from 'next/link';

export default function TravelerInfo() {
  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg text-white">
                <span className="material-symbols-outlined">flight_takeoff</span>
              </div>
              <h1 className="text-xl font-bold tracking-tight">TravelFlow</h1>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <div className="flex items-center gap-2 text-primary">
                <span className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-xs text-white">3</span>
                <span className="text-sm font-bold">Details</span>
              </div>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-3xl font-bold">Traveler Information</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Please provide details for the 2 travelers selected.</p>
            </div>

            {/* Traveler 1 - Adult */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-primary">person</span>
                  <h3 className="text-xl font-bold">Traveler 1 - Adult</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-full">
                    <Input label="Full Name" placeholder="As it appears on your document" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nationality</label>
                    <select className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary px-4 py-3">
                      <option>United States</option>
                      <option>Spain</option>
                      <option>France</option>
                      <option>United Kingdom</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Document Type</label>
                    <select className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary px-4 py-3">
                      <option>Passport</option>
                      <option>DNI / ID Card</option>
                    </select>
                  </div>
                  <Input label="Document Number" placeholder="Enter number" />
                  <Input label="Date of Birth" type="date" />
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Gender</label>
                    <div className="flex gap-4 mt-3">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input className="text-primary focus:ring-primary" name="gender-1" type="radio"/>
                        <span>Male</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input className="text-primary focus:ring-primary" name="gender-1" type="radio"/>
                        <span>Female</span>
                      </label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Traveler 2 - Child */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <span className="material-symbols-outlined text-primary">child_care</span>
                  <h3 className="text-xl font-bold">Traveler 2 - Child</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="col-span-full">
                    <Input label="Full Name" placeholder="Full name of the child" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Nationality</label>
                    <select className="w-full rounded-xl border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 focus:ring-primary focus:border-primary px-4 py-3">
                      <option>United States</option>
                      <option>Spain</option>
                    </select>
                  </div>
                  <Input label="Document Number" placeholder="Enter number" />
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Date of Birth" type="date" />
                    <Input label="Age" value="8" readOnly className="bg-slate-100 dark:bg-slate-800/50 text-slate-500 text-center" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4">
              <Link href="/destinations/machu-picchu">
                <Button variant="outline" size="lg" className="gap-2">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Back
                </Button>
              </Link>
              <Link href="/booking/payment">
                <Button variant="primary" size="lg" className="gap-2">
                  Proceed to Payment
                  <span className="material-symbols-outlined text-sm">payments</span>
                </Button>
              </Link>
            </div>
          </div>

          <aside className="w-full lg:w-96">
            <div className="sticky top-24 space-y-4">
              <Card className="overflow-hidden">
                <div className="relative h-32 w-full">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
                  <img className="absolute inset-0 w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBLPVYCo2-Welqq21qSdDElqGkYp97-rqePtdKsO-3YEZjWN4FdyhK2auPXXv3MDL3wFleJdXxyYtAWtiBjfRphncB8pDBxLNh9YtXLiylXxItkzPeZcocDQcTDMsRjrJqet73tKI1inVHrkqKgV9stgzeucnKejsRLmsQYGOURtLtJED-iY0tpAYyC3ax4ic_oy4zUcL_f1o5Mwb1EWOqdhvQ06T7xKwhyhj2rnJDwgF_Rjwa2z_qXxi20xIXut6dMQuS1Q-RlHas" />
                </div>
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold mb-4">Reservation Summary</h4>
                  <div className="space-y-4">
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined text-slate-400">location_on</span>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-tight">Site</p>
                        <p className="text-sm font-medium">Ancient Citadel of Machu Picchu</p>
                      </div>
                    </div>
                    <div className="flex gap-3">
                      <span className="material-symbols-outlined text-slate-400">calendar_month</span>
                      <div>
                        <p className="text-xs text-slate-500 uppercase font-bold tracking-tight">Date & Time</p>
                        <p className="text-sm font-medium">October 24, 2024 • 08:30 AM</p>
                      </div>
                    </div>
                  </div>
                  <hr className="my-6 border-slate-100 dark:border-slate-800"/>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center pt-2">
                      <span className="text-lg font-bold">Total Price</span>
                      <span className="text-2xl font-bold text-primary">$136.50</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <div className="bg-primary/5 dark:bg-primary/10 border border-primary/20 p-4 rounded-xl flex gap-3">
                <span className="material-symbols-outlined text-primary">verified_user</span>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  Your personal information is encrypted and securely processed. We never store full document numbers.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
