import type { Metadata } from "next";
import NavBar from "../components/NavBar";
import { config } from "@fortawesome/fontawesome-svg-core";
import '@fortawesome/fontawesome-svg-core/styles.css';
import Script from "next/script";
import Footer from "./components/Footer";
config.autoAddCss = false;



export const metadata: Metadata = {
  metadataBase: new URL("https://nova-it-solutions.vercel.app"),
  title: { default: "Nova IT Solutions | Technology Consulting", template: "%s | Nova IT Solutions" },
  description: "Technology consulting, custom software, workflow automation, and technical staffing for government and enterprise organizations.",
  alternates: { canonical: "/" },
  openGraph: { siteName: "Nova IT Solutions", locale: "en_US", type: "website", images: ["/images/second_hero_background.png"] },
  verification: {
    google: "bUwM0nGN1XOLiYGx9iTCNlNYfCCWJofBLwj9_nzKHoY",
  },
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Google tag (gtag.js)  */}
      <Script src="https://www.googletagmanager.com/gtag/js?id=G-5WN9CP1ND8"
  strategy="afterInteractive"
  async />
      <Script id="google-analytics" strategy="afterInteractive">
            {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-5WN9CP1ND8');
        `}
      </Script>
      {/* Google Tag Manager Search Console */}
      <meta name="google-site-verification" content="DEohOwrKiQlUj-eSCx_txHLBMIA72YAKBDs3-45fC4o" />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <NavBar />
      {children}
      <Footer />
    </>
  );
}
