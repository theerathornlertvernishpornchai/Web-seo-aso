import type { ReactNode } from "react";
import Link from "next/link";
import { absoluteUrl } from "@/lib/site";

export function Breadcrumbs({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
    <>
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          ...(item.href ? { item: absoluteUrl(item.href) } : {}),
        })),
      }}
    />
    <nav aria-label="เส้นทางนำทาง" className="crumb-bar">
      <ol className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center gap-x-1.5 gap-y-0.5 px-5 py-1 text-xs leading-4 sm:px-8">
        {items.map((item, index) => {
          const last = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden className="text-[0.7rem] text-gold">
                  /
                </span>
              ) : null}
              {item.href && !last ? (
                <Link href={item.href} className="text-burgundy/75 hover:text-ruby">
                  {item.label}
                </Link>
              ) : (
                <span className={last ? "font-medium text-burgundy" : "text-burgundy/75"}>{item.label}</span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
    </>
  );
}

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: ReactNode;
  lede: string;
}) {
  return (
    <header className="page-intro max-w-3xl">
      <p className="text-xs font-medium tracking-[0.14em] text-gold">
        {eyebrow}
      </p>
      <h1 className="mt-3 text-4xl leading-tight font-semibold text-burgundy sm:text-5xl">{title}</h1>
      <p className="mt-5 text-lg leading-8 text-charcoal/80">{lede}</p>
    </header>
  );
}

export function SampleNotice({ text }: { text: string }) {
  return (
    <p className="border border-gold/70 bg-gold/15 px-4 py-3 text-sm leading-7 text-burgundy">
      {text}
    </p>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
