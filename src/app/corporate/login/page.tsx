import React from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function CorporateLogin() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-950/40 backdrop-blur-lg">
      <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-2xl shadow-2xl border border-primary/20 overflow-hidden flex flex-col">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-3 mb-6">
            <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-white">
              <span className="material-symbols-outlined">lock</span>
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight">Portal Login</h2>
              <p className="text-sm text-slate-500">Enter your corporate credentials</p>
            </div>
          </div>
          <form className="space-y-4" action="/corporate/dashboard">
            <Input label="RUC / Tax ID" placeholder="20XXXXXXXXX" icon="badge" />
            <Input label="Email Address" type="email" placeholder="admin@company.com" icon="mail" />
            <Input label="Password" type="password" placeholder="••••••••" icon="key" />

            <div className="flex items-center justify-between py-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input className="rounded text-primary focus:ring-primary" type="checkbox"/>
                <span className="text-sm text-slate-500">Remember me</span>
              </label>
              <a className="text-sm font-semibold text-primary hover:underline" href="#">Forgot password?</a>
            </div>

            <Button variant="primary" size="xl" className="w-full" type="submit">
              Login to Portal
            </Button>
          </form>
        </div>
        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-t border-primary/10 text-center">
          <p className="text-sm text-slate-500">Need help? <a className="text-primary font-bold hover:underline" href="#">Contact Support</a></p>
        </div>
      </div>
    </div>
  );
}
