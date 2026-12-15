import type { Metadata } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { CommandSearchModal } from "@/components/command-search";
import { CompareTray } from "@/components/compare-tray";
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from "@/lib/seo";

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-newsreader",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const defaultDescription =
  "Discover curated open-source alternatives to proprietary AI stacks and tools. Compare coding agents, local LLM runners, RAG engines, vector databases, and AI observability platforms.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AltStack — Open Source AI Stack Directory",
    template: "%s | AltStack",
  },
  description: defaultDescription,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: "AltStack — Open Source AI Stack Directory",
    description: defaultDescription,
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "AltStack — Open Source AI Stack Directory",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AltStack — Open Source AI Stack Directory",
    description: defaultDescription,
    images: [DEFAULT_OG_IMAGE],
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem('altstack-theme');
    var resolved = stored === 'light' || stored === 'dark'
      ? stored
      : (stored === 'system'
          ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
          : 'dark');
    if (resolved === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${ibmPlexSans.variable} ${newsreader.variable} ${ibmPlexMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="bg-background text-foreground font-sans antialiased min-h-screen flex flex-col selection:bg-primary/25 selection:text-foreground">
        <ThemeProvider>
          <SiteHeader />
          {/* Future AdSense / sponsor top banner slot can be mounted below header */}
          <main className="flex-1 pt-[56px]">{children}</main>
          <SiteFooter />
          <CommandSearchModal />
          <CompareTray />
        </ThemeProvider>
      </body>
    </html>
  );
}
