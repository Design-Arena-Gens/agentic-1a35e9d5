import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BudgetProvider } from "@/contexts/BudgetContext";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BudgetWise - Smart Financial Management",
  description: "Take control of your financial future with our intuitive budgeting platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <BudgetProvider>
          {children}
        </BudgetProvider>
      </body>
    </html>
  );
}
