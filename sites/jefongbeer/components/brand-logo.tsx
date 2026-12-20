const logoSources = {
  onDark: "/brand/JFB888-Header-Logo.svg",
  onLight: "/brand/JFB888-Logo-LightBG.svg",
};

export const brandLogo = {
  width: 660,
  height: 155,
  homeLabel: "เจ๊ฟองเบียร์888 — หน้าแรก",
};

export function BrandLogo({
  className,
  loading,
  variant = "onDark",
}: {
  className?: string;
  loading?: "eager" | "lazy";
  variant?: keyof typeof logoSources;
}) {
  return (
    <img
      className={className}
      src={logoSources[variant]}
      alt=""
      width={brandLogo.width}
      height={brandLogo.height}
      loading={loading}
      decoding="async"
    />
  );
}
