import "./globals.css";
import Script from "next/script";
import CookieBanner from "../components/CookieBanner";

export const metadata = {
  title: "TOXENTRA — Your Partner in Science, Safety, and Approval",
  description:
    "TOXENTRA is an independent toxicology and regulatory consulting company supporting pharmaceutical, medical device, cosmetic, chemical and nutraceutical companies with scientific safety and regulatory expertise.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Google Consent Mode: all storage denied until the visitor accepts */}
        <Script id="consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              analytics_storage: 'denied',
              wait_for_update: 500
            });
          `}
        </Script>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18340910202"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18340910202');
          `}
        </Script>
      </head>
      <body className="font-sans antialiased text-slate-800">
        {children}
        <CookieBanner />
      </body>
    </html>
  );
}
