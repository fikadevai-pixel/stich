import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const destinations = [
  {
    id: 'machu-picchu',
    name: 'Machu Picchu',
    country: 'Peru',
    price: '$45.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCryO3A-B29NYVXCiwUz1fnbGyAgXQjeFJJJwS2CL0CQx4FO86rDC_JxtU7ug0qtKosof5WbRir4FJf9YWYSLKLsKpNKQoS1XINJppfysn4ODSrXRePt4aRnCv7RhU2EaRDwC_NMd33G_uPfqhMXvOpFSm-qDTKzP9rsuBwOyYd2L6Otj89EQYKXvLZQJEq_LaPiWwvnu4VMlCN-s23GsUilMR6bz-QvxCyqS-D0E8XGGhPOph3da3no2Q7pqTtPzwgCkAc4jtsioE',
    description: 'Experience the breathtaking views and the ancient mysteries of the Incan Empire.'
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal',
    country: 'India',
    price: '$35.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDicfO5Z6YzCuJAs2U431d3jaapZRGsoP7zzyRZOH0bZWc0AuEIOv1NoMoW8eAQINiUMTlllKsf7M-ZgrtpF56_WHb7hT__OEgfMqmnCilVX41RuyRWk3mTjUZA68W5Y9XaC84Rg_k6Sybf003tb8qqDMoAxL2fb1sXyNk6kegjzONoRaqUd7WNHDFWrBhl6r1ApFHm1KE7nOdxn9ULCmufndiTzdzQKwK_KV1qGotasaQC2dUwrWIzjr7fzGcfKqARWpXrNcNAphE',
    description: 'Walk through the ivory-white marble monument to eternal love in Agra.'
  },
  {
    id: 'cinque-terre',
    name: 'Cinque Terre',
    country: 'Italy',
    price: '$28.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAH6AKQ1SWrF6ObASPiO0E9UKXLCm-OORFZHjlcHbRRionrxd1uhoyIqjygSb_ewX1_OI6vy_kYE3GS2FMne8UcOO4911MPAy9Vm-MnJrq4Lgle4lF9oRPJd-1bNyfba9_Ir8larw677aXSBXhVgoxVKEGDZMC7HqUJaliknoTpWdrvoWOjU0ShYPYtUyC6_GU1AFB6WwKjPLQQVkvp4Viv4yHab1cISX73Ob-gJpkpdTSEqDBm0C4MUdXCWJ16F8ImK54xurSaYQ0',
    description: 'Discover the heart of the Mediterranean with colorful cliffside houses.'
  },
  {
    id: 'eiffel-tower',
    name: 'Eiffel Tower',
    country: 'France',
    price: '$32.00',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDQn8YRBstCfqNpiP2b58El4b8omhiPnwbSb3buOmUxTedV0bc01AqAFb1LTPumM4QfMI8pm1Z6_zW3NXms-pEJwwj13msuqYIySbeK0BDnceCQVNVImOhfrZ9T-GqG613yReRTpDn9AOJYp8AY7H-hNB-TsXXYzysIeFCQHmUmiqNOHWTtc2jBdaN9erj_AElDmd1O0xG4zLgHF8VOTRrJOkjdOdmSf2MV_66m_VTo6swzZpbgpfWeygE1nrGHnBWXsIgfy4w2moo',
    description: 'Skip the line and ascend to the top for the best panoramic views of Paris.'
  }
];

export default function LandingPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 lg:px-20 py-12 lg:py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-8 order-2 lg:order-1">
              <div className="space-y-4">
                <span className="bg-primary/10 text-primary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider italic">Memories for a lifetime</span>
                <h1 className="text-slate-900 dark:text-white text-5xl lg:text-6xl font-black leading-[1.1] tracking-tight">
                  Explore historic wonders <span className="text-primary">together</span>
                </h1>
                <p className="text-slate-600 dark:text-slate-400 text-lg lg:text-xl font-medium max-w-lg">
                  Seamless ticket booking for the world&apos;s most iconic heritage sites. Perfect for families, designed for comfort.
                </p>
              </div>

              <div className="relative max-w-xl">
                <div className="flex items-center bg-white dark:bg-slate-800 p-2 rounded-2xl shadow-xl shadow-primary/5 border border-slate-100 dark:border-slate-700">
                  <span className="material-symbols-outlined text-slate-400 ml-4">search</span>
                  <input
                    className="w-full border-none bg-transparent focus:ring-0 text-slate-900 dark:text-white placeholder:text-slate-400 py-3 px-4"
                    placeholder="Search for historical sites..."
                    type="text"
                  />
                  <Button variant="primary" size="lg" className="rounded-xl">Search</Button>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary/20 rounded-full blur-2xl"></div>
                <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-primary/10 rounded-full blur-3xl"></div>
                <img
                  alt="Family exploring"
                  className="rounded-xl shadow-2xl relative z-10 w-full object-cover aspect-[4/3]"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_HN2xSKxZLWRUmLg2sZhPPoZQZcfJfpr6VMxs7KCzAzOxaF4yu4d729c8puWmKAlZ7UH_7okq6wDPnBRQCIXMK935f1dCI6o7jIOD7ocvbi4mpURnPyQ2JhzDufe3wedCesRwUgYLyBlg8Q3ju77uTDsRHKIDgtPQ0MXUtvxa8_msU2nvc53_BGqbmRik_Ze7tblKku4dJel_51VIqYbWGyE5ipELl6OdNRtfGN6S-CLVu2Rjc4eGrO_gGYUHNORXPP6zDYGiXWg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Destination Grid */}
        <section className="bg-white dark:bg-slate-900/50 py-20">
          <div className="max-w-7xl mx-auto px-6 lg:px-20">
            <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-2">
                <h2 className="text-slate-900 dark:text-white text-4xl font-black tracking-tight">Select Your Destination</h2>
                <p className="text-slate-500 dark:text-slate-400 text-lg font-medium">Find the perfect spot for your next family adventure.</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="p-2 rounded-full border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {destinations.map((dest) => (
                <div key={dest.id} className="group bg-background-light dark:bg-slate-800/50 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 flex flex-col h-full border border-transparent hover:border-primary/20">
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={dest.image} />
                    <div className="absolute top-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary">{dest.country}</div>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-slate-900 dark:text-white text-xl font-bold mb-2">{dest.name}</h3>
                    <p className="text-slate-500 dark:text-slate-400 text-sm mb-4 line-clamp-2">
                      {dest.description}
                    </p>
                    <div className="mt-auto space-y-4">
                      <div className="flex items-center justify-between">
                        <p className="text-slate-400 text-xs font-semibold uppercase">Starting from</p>
                        <p className="text-primary text-xl font-black">{dest.price}</p>
                      </div>
                      <Link href={`/destinations/${dest.id}`} className="block">
                        <Button variant="outline" className="w-full py-3 bg-primary/10 dark:bg-primary/20 text-primary font-bold rounded-xl hover:bg-primary hover:text-white transition-all">
                          Buy Tickets
                        </Button>
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-16 bg-primary/5 dark:bg-primary/10 p-8 lg:p-12 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 border border-primary/10">
              <div className="space-y-4 text-center md:text-left">
                <h3 className="text-2xl lg:text-3xl font-black text-slate-900 dark:text-white">Planning a group visit?</h3>
                <p className="text-slate-600 dark:text-slate-400 font-medium">Get special discounts for families and groups of more than 10 people.</p>
              </div>
              <Button variant="primary" size="xl" className="whitespace-nowrap">Check Group Rates</Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
