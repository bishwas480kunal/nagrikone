import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'NagrikOne | Citizen portal',description:'Find welfare schemes, prepare private drafts and check status on official portals.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}

