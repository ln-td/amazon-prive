import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
export const metadata: Metadata = { title: 'Amazon Privé — The luxury of having it taken care of', description: 'A more personal way to shop. One request, one trusted platform, everything taken care of.' };
export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
