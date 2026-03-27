import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import "leaflet/dist/leaflet.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Wing Zone | Boneless Wings, Tenders, Original Chicken Wings Near Me",
  description: "Develpoed by next.js",
  icons: {
    icon: "/favicon.png",
  },
};

export default function WebsiteLayout({ children }) {
  return (
    <div className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      {children}
    </div>
  );
}
