import { ThemeProvider } from '@/components/theme-provider';

import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
});

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Clocks',
    description:
        'Clocks made of clocks - Created by Rúben Fernandes, inspired by EntropyReversed',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang='en' suppressHydrationWarning>
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased`}
            >
                <ThemeProvider
                    attribute='class'
                    defaultTheme='system'
                    themes={[
                        'light',
                        'dark',
                        'claude',
                        'claude-dark',
                        'bold-tech',
                        'bold-tech-dark',
                        'neo-brutalism',
                        'neo-brutalism-dark',
                    ]}
                    enableSystem
                    disableTransitionOnChange
                >
                    <div className='flex flex-col h-screen overflow-hidden'>
                        {children}
                    </div>
                </ThemeProvider>
            </body>
        </html>
    );
}
