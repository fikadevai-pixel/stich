import React from 'react';
import Link from 'next/link';
import { Button } from '../ui/Button';

export const Navbar = () => {
  return (
    <header className="flex items-center justify-between whitespace-nowrap border-b border-primary/10 px-6 py-4 lg:px-20 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-50">
      <Link href="/" className="flex items-center gap-2 text-primary">
        <span className="material-symbols-outlined text-3xl">confirmation_number</span>
        <h2 className="text-slate-900 dark:text-white text-xl font-extrabold tracking-tight">TouristPass</h2>
      </Link>

      <nav className="hidden md:flex items-center gap-8">
        <Link href="/destinations" className="text-slate-600 dark:text-slate-300 text-sm font-semibold hover:text-primary transition-colors">
          Destinations
        </Link>
        <Link href="/booking/manage" className="text-slate-600 dark:text-slate-300 text-sm font-semibold hover:text-primary transition-colors">
          Manage Booking
        </Link>
        <Link href="/corporate/login" className="text-slate-600 dark:text-slate-300 text-sm font-semibold hover:text-primary transition-colors">
          Company Login
        </Link>
      </nav>

      <div className="flex items-center gap-4">
        <Button variant="primary" size="md">
          Get Started
        </Button>
      </div>
    </header>
  );
};
