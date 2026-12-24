import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'فائض | كل حاجة ليها قيمة عند حد تاني', description: 'سوق فائض للبيع والشراء والتبديل في مصر' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>;
}
