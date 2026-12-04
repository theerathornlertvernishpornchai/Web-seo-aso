import Link from "next/link";

export function Breadcrumbs({
  items,
}: {
  items: { href?: string; label: string }[];
}) {
  return (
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
  );
}

export function PageIntro({
  eyebrow,
  title,
  lede,
}: {
  eyebrow: string;
  title: string;
  lede: string;
}) {
  return (
    <header className="page-intro max-w-3xl">
      <p className="text-xs font-medium tracking-[0.14em] text-gold">
        {eyebrow}
      </p>
      <h1 className="ink-sheen mt-3 text-4xl leading-tight font-semibold sm:text-5xl" data-name={title}>
        <span>{title}</span>
      </h1>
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
