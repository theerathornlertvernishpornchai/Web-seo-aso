import Image from "next/image";

export function SiteFigure({
  src,
  alt,
  caption,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  caption: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <figure className={className}>
      <Image
        src={src}
        alt={alt}
        width={1152}
        height={864}
        sizes="(min-width: 1024px) 520px, 100vw"
        priority={priority}
        className="h-auto w-full border border-gold/50 bg-white"
      />
      <figcaption className="mt-3 text-sm leading-6 text-charcoal/60">{caption}</figcaption>
    </figure>
  );
}
