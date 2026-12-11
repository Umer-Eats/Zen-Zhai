import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Zen Zhai · A home in harmony',description:'Find your place of balance. Explore beautiful homes through the lens of traditional feng shui.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body>{children}</body></html>}
