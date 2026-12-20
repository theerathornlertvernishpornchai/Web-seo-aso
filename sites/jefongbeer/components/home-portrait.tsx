import { site } from "@/lib/site";

export function HomePortrait() {
  return (
    <figure className="fbv2-home-portrait">
      <img src={site.portrait} alt={site.portraitAlt} width={720} height={960} />
    </figure>
  );
}
