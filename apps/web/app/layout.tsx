import type { Metadata } from "next";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { analyticsIds } from "@/lib/marketing-links";
import { getSiteUrl } from "@/lib/site-url";
import "./globals.css";
import "./backend.css";
import "./theme.css";

// Apply an explicit choice before first paint. CSS follows the device otherwise.
const restoreTheme = `try {
  const theme = localStorage.getItem("qgritai-theme");
  if (theme === "dark" || theme === "light") document.documentElement.dataset.theme = theme;
} catch {}`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: "QGRITAI",
  title: {
    default: "QGRITAI | Founder-led, agent-powered AI transformation",
    template: "%s | QGRITAI",
  },
  description: "QGRITAI helps businesses understand, build, and operate practical AI agents, automations, and intelligent systems through a founder-led, agent-powered delivery model.",
  openGraph: {
    type: "website",
    siteName: "QGRITAI",
    title: "QGRITAI | Founder-led, agent-powered AI transformation",
    description: "Strategy, automation, agents, applications, and managed AI operations for real business work.",
  },
  twitter: {
    card: "summary",
    title: "QGRITAI | Founder-led, agent-powered AI transformation",
    description: "Strategy, automation, agents, applications, and managed AI operations for real business work.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const ids = analyticsIds({ ga: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, linkedin: process.env.NEXT_PUBLIC_LINKEDIN_PARTNER_ID });
  return <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: restoreTheme }} /></head>
    <body>{children}<AnalyticsConsent gaId={ids.ga} linkedinPartnerId={ids.linkedin}/></body></html>;
}
