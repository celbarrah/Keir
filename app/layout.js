import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { LoaderProvider } from "@/context/Loader";
import Loader from "@/components/load";


const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-plus-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Keir Supplements",
  description: "Découvrez nos packs conçus pour accompagner vos besoins essentiels.",
  icons: {
    icon: "/favicon.png",       // main icon
    shortcut: "/favicon.png",   // for shortcut/favicon
    apple: "/favicon.png",      // iOS home screen
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${plusJakartaSans.variable} antialiased`}
      >
        <LoaderProvider>
          <Loader />
          <div className="bg-[#F3F3F3] pb-4 px-2 md:px-16 overflow-hidden">
          {children}
        </div>
        </LoaderProvider>
      </body>
    </html>
  );
}
