"use client";

import Script from "next/script";
import { useConsenso } from "./Consenso";

const GTM_IDS = [
  process.env.NEXT_PUBLIC_GTM_ID ?? "GTM-PDLP9C9M", // Google Analytics
  "GTM-TBQLLSM5", // Google Ads
];

/** Google Tag Manager: si carica solo in produzione e solo dopo il consenso a statistiche e pubblicità. */
export function Analytics() {
  const { preferenze } = useConsenso();
  if (process.env.NODE_ENV !== "production" || preferenze?.statistiche !== "accettato") return null;
  return GTM_IDS.map((id) => (
    <Script key={id} id={`gtm-${id}`} strategy="afterInteractive">
      {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
    </Script>
  ));
}
