import type { Metadata } from "next";
import NavBar from "../components/NavBar";
import { config } from "@fortawesome/fontawesome-svg-core";
import '@fortawesome/fontawesome-svg-core/styles.css';
import Script from "next/script";
import Footer from "./components/Footer";
config.autoAddCss = false;
const googleTagManagerId = "GTM-MN7GM852";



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
      <noscript>
        <iframe
          src={`https://www.googletagmanager.com/ns.html?id=${googleTagManagerId}`}
          height="0"
          width="0"
          style={{ display: "none", visibility: "hidden" }}
          title="Google Tag Manager"
        />
      </noscript>
      <Script
        id="google-tag-manager"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            window.gtag = function gtag(){window.dataLayer.push(arguments);};
            window.gtag('js', new Date());
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${googleTagManagerId}');
          `,
        }}
      />
      <meta name="google-site-verification" content="DEohOwrKiQlUj-eSCx_txHLBMIA72YAKBDs3-45fC4o" />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <NavBar />
      {children}
      <Footer />
    </>
  );
}
