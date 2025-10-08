// app/layout.tsx
import { Raleway } from "next/font/google";
import "./globals.css";
import { Noto_Sans_Devanagari } from "next/font/google";
import ClientLayout from "./client-layout";
import { Toaster } from "react-hot-toast";

export const noto = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "700"],
  display: "swap",
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata = {
  title: "Antarnaa - Your Ayurvedic Wellness Companion",
  description:
    "Connect with certified Ayurvedic doctors for personalized wellness solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${raleway.variable} antialiased`}>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: "rgba(21, 128, 61, 0.9)", // Tailwind green-700
              color: "#fff",
              fontWeight: "500",
              padding: "12px 16px",
              borderRadius: "8px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              backdropFilter: "blur(6px)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
            },
            success: {
              iconTheme: {
                primary: "#bbf7d0", // Tailwind green-100
                secondary: "#fff",
              },
            },
            error: {
              style: {
                background: "rgba(220, 38, 38, 0.9)", // Tailwind red-600
              },
              iconTheme: {
                primary: "#fecaca", // Tailwind red-100
                secondary: "#fff",
              },
            },
          }}
        />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
