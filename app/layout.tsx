import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Zen Zhai · A home in harmony',description:'Find your place of balance. Explore beautiful homes through the lens of traditional feng shui.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><link rel="preload" href="/fonts/zen-zhai-brush.otf" as="font" type="font/otf" crossOrigin="anonymous"/></head><body>{children}</body></html>}
