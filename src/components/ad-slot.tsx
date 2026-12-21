import Script from "next/script";

/**
 * Single unobtrusive ad slot, rendered only when both build-time env vars are
 * set (NEXT_PUBLIC_ADSENSE_CLIENT and NEXT_PUBLIC_ADSENSE_SLOT). Without a
 * slot ID from the AdSense dashboard nothing is rendered — the loader script
 * in the root layout still serves, so Auto Ads remain possible.
 */
export function AdSlot() {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const slot = process.env.NEXT_PUBLIC_ADSENSE_SLOT;

  if (!client || !slot) {
    return null;
  }

  return (
    <div
      aria-label="Advertisement"
      className="mx-auto w-full max-w-6xl px-4 py-6"
    >
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
      <Script id="adsbygoogle-slot-init" strategy="afterInteractive">
        {`(adsbygoogle = window.adsbygoogle || []).push({});`}
      </Script>
    </div>
  );
}
