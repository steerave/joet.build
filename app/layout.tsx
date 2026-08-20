import type { Metadata } from "next";
import { Bricolage_Grotesque, Work_Sans } from "next/font/google";
import "./globals.css";
import EdgeStrip from "@/components/EdgeStrip";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "800"],
  variable: "--font-bricolage",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sarun (Joe) Teeravechyan — Senior Digital Delivery Leader",
  description:
    "Senior digital leader delivering complex national programs across North America. Now focused on how AI lands inside organizational delivery: where it fits, how systems are designed around existing workflows, how teams adapt.",
  openGraph: {
    title: "Sarun (Joe) Teeravechyan — Senior Digital Delivery Leader",
    description:
      "Senior digital leader delivering complex national programs across North America. Now focused on how AI lands inside organizational delivery: where it fits, how systems are designed around existing workflows, how teams adapt.",
    type: "website",
  },
};

/**
 * Runs before the body paints. Only when this adds `js-reveal` does any
 * content start hidden, so a visitor with JavaScript off, or with reduced
 * motion turned on, never waits for an animation that will not arrive.
 */
const revealBootstrap = `try{if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window){document.documentElement.classList.add('js-reveal')}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${workSans.variable} ${bricolage.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootstrap }} />
      </head>
      <body className="font-sans antialiased">
        <EdgeStrip />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-ink focus:outline-none"
        >
          Skip to main content
        </a>
        <div className="lg:ml-11">{children}</div>
      </body>
    </html>
  );
}
