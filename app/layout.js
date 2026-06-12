import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Intelligent Systems Innovation",
    template: "%s | Intelligent Systems Innovation",
  },
  description:
    "Intelligent Systems Innovation builds AI-powered mobility intelligence and human-centric safety systems for future-ready cities.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
