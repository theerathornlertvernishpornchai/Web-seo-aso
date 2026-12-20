import Image from "next/image";
import { DownloadIcon } from "@/components/icons";
import { wallpapers } from "@/lib/mongkol";

export function WallpaperBoard() {
  return (
    <ul className="grid gap-6 md:grid-cols-2">
      {wallpapers.map((item) => (
        <li key={item.id} id={item.id} className="v3-card overflow-hidden p-0">
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(min-width: 768px) 420px, 100vw"
            className="v3-wallpaper"
          />
          <div className="p-5">
            <h2 className="text-2xl font-semibold text-burgundy">{item.title}</h2>
            <p className="mt-3 leading-8 text-charcoal/80">{item.summary}</p>
            <a href={item.src} download={item.filename} className="btn-gold mt-4">
              <DownloadIcon />
              ดาวน์โหลดภาพ WebP
            </a>
          </div>
        </li>
      ))}
    </ul>
  );
}
