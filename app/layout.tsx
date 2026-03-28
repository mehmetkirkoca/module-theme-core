import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Module CMS',
  description: 'Powered by Module CMS',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
