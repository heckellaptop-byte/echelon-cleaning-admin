import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Echelon Cleaning Admin',
  description: 'Private admin dashboard for Echelon Cleaning bookings',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
