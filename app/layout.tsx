import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import GlobalProvider from "@/components/global-provider";
import { Toaster } from "@/components/ui/sonner"


const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Home - Zorvyn Finance Dashboard",
  description:
    "Building secure, compliant, and intelligent financial systems that scale with you.",
  icons: {
    icon: "/zorvynfulllogolight.svg"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${roboto.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {" "}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange>
          <GlobalProvider>{children}</GlobalProvider>
          <Toaster />

        </ThemeProvider>
      </body>
    </html>
  );
}
