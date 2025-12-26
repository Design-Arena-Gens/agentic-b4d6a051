import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Furniture Ad Agent',
  description: 'Generate polished furniture advertising copy in seconds.'
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
