import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { AuthProvider } from "@/context/AuthContext";
import SignIn from "./auth/login/page";
import { LocationProvider } from "@/context/LocationContext";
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
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <LocationProvider>
            {children} <SignIn />
          </LocationProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
