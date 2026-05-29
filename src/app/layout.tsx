import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "InfyNest — AI-Powered Luxury Real Estate",
    template: "%s · InfyNest",
  },
  description:
    "InfyNest is the next-generation AI real estate platform. Discover, valuate and invest in premium properties across India with data-driven insights.",
  keywords: [
    "real estate",
    "AI valuation",
    "luxury homes",
    "property investment",
    "India",
    "InfyNest",
  ],
  authors: [{ name: "InfyNest" }],
  openGraph: {
    title: "InfyNest — AI-Powered Luxury Real Estate",
    description:
      "Discover, valuate and invest in premium properties across India.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf7" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0d14" },
  ],
};

// Force dynamic rendering - Clerk requires runtime context
export const dynamic = "force-dynamic";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#d4961f",
          borderRadius: "0.75rem",
        },
      }}
    >
      <html
        lang="en"
        suppressHydrationWarning
        className={`${inter.variable} ${playfair.variable}`}
      >
        <body className="min-h-screen font-sans antialiased">
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Navbar />
            <main className="min-h-screen pt-16">{children}</main>
            <Footer />
            <Toaster
              position="bottom-right"
              toastOptions={{
                classNames: {
                  toast:
                    "bg-background border border-border shadow-2xl backdrop-blur-xl",
                },
              }}
            />
          </ThemeProvider>
        </body>
      </html>
    </ClerkProvider>
  );
}
