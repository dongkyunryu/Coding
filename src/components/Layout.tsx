import type { PropsWithChildren } from 'react';
import { Navbar } from './Navbar';

export const Layout = ({ children }: PropsWithChildren) => (
  <div className="min-h-screen bg-slate-50">
    <Navbar />
    <main className="mx-auto max-w-7xl p-4">{children}</main>
  </div>
);
