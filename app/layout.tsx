import "./globals.css";
export const metadata = {title:"BBI Züri West – Essensplanung"};
export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="de"><body>{children}</body></html>;
}
