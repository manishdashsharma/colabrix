import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Colabrix - Coming Soon",
  description: "Next-generation project management platform. Where teams collaborate, plan, and ship faster. Kanban, Scrum, and Hybrid workflows for modern teams.",
  keywords: "project management, collaboration, kanban, scrum, agile, team collaboration, task management, sprint planning",
  authors: [{ name: "Colabrix" }],
  openGraph: {
    title: "Colabrix - Coming Soon",
    description: "Next-generation project management platform. Where teams collaborate, plan, and ship faster.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
