import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Manufacturing Automation Readiness Assessment",
  description:
    "Answer 10 questions to get your Manufacturing Automation Readiness Score, key opportunities and a personalised recommendation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={dmSans.variable}>
      <body>
        {children}
        {/* Google Tag Manager (GTM-52ZSNWZF) */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script id="gtm" src="https://www.googletagmanager.com/gtm.js?id=GTM-52ZSNWZF" strategy="afterInteractive" />
        {/* Second GTM container (GTM-MXR3NBPX), shares the dataLayer set up above */}
        <Script id="gtm-2" src="https://www.googletagmanager.com/gtm.js?id=GTM-MXR3NBPX" strategy="afterInteractive" />
        {/* Google Ads tag (AW-18541801296), needed for the lead conversion event in Results */}
        <Script id="gads" src="https://www.googletagmanager.com/gtag/js?id=AW-18541801296" strategy="afterInteractive" />
        <Script id="gads-config" strategy="afterInteractive">
          {`gtag('config', 'AW-18541801296');`}
        </Script>
        {/* Meta Pixel (1438427401694723) */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1438427401694723');
fbq('track', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src="https://www.facebook.com/tr?id=1438427401694723&ev=PageView&noscript=1"
          />
        </noscript>
      </body>
    </html>
  );
}
