import Image from "next/image";
import type { PlacePhoto } from "@/lib/place-photos";

export function PlacePhotoFigure({
  photo,
  sizes,
  priority = false,
}: {
  photo: PlacePhoto;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <figure className="place-photo">
      <Image
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        sizes={sizes}
        className="place-photo-img"
        loading={priority ? "eager" : "lazy"}
        preload={priority}
      />
      <figcaption className="place-photo-credit">
        ภาพ: {photo.photographer} ·{" "}
        <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">
          {photo.license}
        </a>
        {" · "}
        <a href={photo.sourcePage} target="_blank" rel="noopener noreferrer">
          ที่มาของภาพ
        </a>
        {photo.dateTaken ? ` · ${photo.dateTaken}` : ""}
      </figcaption>
    </figure>
  );
}
