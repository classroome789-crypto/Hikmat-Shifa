import type { Metadata } from "next";
import { getSetupIssues, siteUrl } from "@/scripts/setup-config.cjs";
import "./globals.css";
import { AuthProvider } from "../app/components/auth-provider";
import { Navbar } from "../app/components/navbar";
import { Footer } from "../app/components/footer";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "HIKMAT-SHIFA",
    template: "%s • HIKMAT-SHIFA",
  },
  description: "HIKMAT-SHIFA — herbal and natural care.",
  applicationName: "HIKMAT-SHIFA",
  keywords: [
    "HIKMAT-SHIFA",
    "Herbal care",
    "Natural care",
    "Pakistan",
    "Online Store",
  ],
  metadataBase: siteUrl(process.env.NEXT_PUBLIC_SITE_URL), // change to your real domain later
  icons: {
    icon: "/hikmat-shifa-mark.png",
    shortcut: "/hikmat-shifa-mark.png",
    apple: "/hikmat-shifa-mark.png",
  },
  openGraph: {
    title: "HIKMAT-SHIFA",
    description: "HIKMAT-SHIFA — herbal and natural care.",
    type: "website",
    siteName: "HIKMAT-SHIFA",
    images: [
      {
        url: "/og.png", // optional (add in /public if you want)
        width: 1200,
        height: 630,
        alt: "Hikmat-Shifa herbal care logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HIKMAT-SHIFA",
    description: "HIKMAT-SHIFA — herbal and natural care.",
    images: ["/og.png"], // optional
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (getSetupIssues().length) {
    return <html lang="en"><body className="min-h-dvh bg-slate-50 antialiased">{children}</body></html>;
  }
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col bg-gradient-to-b from-slate-50 via-white to-slate-100 text-slate-900 antialiased">
        <AuthProvider>
          {/* Sticky Navbar lives outside the main container */}
          <Navbar />

          {/* Page wrapper */}
          <div className="store-shell mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 sm:px-6 lg:px-8">
            {/* Main content */}
            <main className="store-content min-w-0 flex-1 py-5 sm:py-8 lg:py-10">
              {/* soft card-like container */}
              <div className="min-w-0">
                {children}
              </div>
            </main>

            {/* Footer should be outside children so it doesn't repeat per page */}
          </div>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
