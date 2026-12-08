/* OFFICIAL BRAND ASSETS — supplied logo files, used as delivered.
   frontend/public/assets/brand/cengen-mark.png        (icon mark, 353x325)
   frontend/public/assets/brand/cengen-logo-full.png   (horizontal lockup, 922x240)
   Nothing here is redrawn: every usage renders the supplied artwork. */

export const CMark = ({ size = 34, className = "", id = "cm" }) => (
  <img
    src="/assets/brand/cengen-mark.png"
    width={size}
    height={Math.round((size * 325) / 353)}
    className={className}
    alt="Cengen AI symbol"
    role="img"
    data-testid={`cengen-mark-${id}`}
  />
);

export const Wordmark = ({ className = "", markSize = 30 }) => (
  <img
    src="/assets/brand/cengen-logo-full.png"
    style={{ height: markSize, width: "auto" }}
    className={className}
    alt="Cengen AI"
    role="img"
    data-testid="cengen-wordmark"
  />
);
