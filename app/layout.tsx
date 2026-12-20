import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title:'Kerala Spa Home | Services Paused',
  description:'Kerala Spa Home is temporarily not accepting bookings or enquiries.',
  robots:{index:false,follow:false},
  verification:{google:'DRuF3fEzikGVzzVJfiHNk4w68EHplNPMdU9Ln8pfxxg'}
};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>{children}</body></html>;
}
