import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'RetailFlow — Retail management, simplified', description: 'A modern retail operations dashboard for inventory, point of sale, customers and reports.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
