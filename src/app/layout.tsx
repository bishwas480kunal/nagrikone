import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'NagrikOne | Welfare access demo',description:'A safe synthetic welfare-access demonstration'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
