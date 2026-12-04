import { site } from "@/lib/site";

const englishName = site.nameEn.toUpperCase();

function Gem({ core = false }: { core?: boolean }) {
  return (
    <svg className={core ? "brand-gem brand-gem-core" : "brand-gem"} viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 0.65 9.35 5 5 9.35 0.65 5Z" />
    </svg>
  );
}

export function BrandRule({
  tone = "light",
  sizerClass = "brand-en",
  className = "",
}: {
  tone?: "light" | "dark";
  sizerClass?: string;
  className?: string;
}) {
  return (
    <span className={`brand-rule brand-rule-${tone} ${className}`} aria-hidden="true">
      <span className={`${sizerClass} brand-rule-sizer`}>{englishName}</span>
      <span className="brand-rule-art">
        <Gem />
        <i className="brand-bar brand-bar-out" />
        <Gem core />
        <i className="brand-bar brand-bar-in" />
        <Gem />
      </span>
    </span>
  );
}

export function BrandMark({
  tone = "light",
  size = "md",
  align = "start",
}: {
  tone?: "light" | "dark";
  size?: "md" | "lg";
  align?: "start" | "center";
}) {
  return (
    <span className={`brand-mark brand-mark-${tone} brand-mark-${size} brand-mark-${align}`}>
      <span className="brand-en">{englishName}</span>
      <span className="brand-th" data-name={site.name}>
        <span>{site.name}</span>
      </span>
      <BrandRule tone={tone} />
    </span>
  );
}
