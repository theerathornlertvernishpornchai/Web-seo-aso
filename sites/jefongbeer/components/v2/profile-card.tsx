import Link from "next/link";
import { Badge } from "@/components/v2/badge";
import { Card } from "@/components/v2/card";

type Props = {
  name: string;
  nameEn: string;
  description: string;
  portrait: string;
  portraitAlt: string;
  href?: string;
};

export function ProfileCard({ name, nameEn, description, portrait, portraitAlt, href = "/about" }: Props) {
  return (
    <Card className="fbv2-profile">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={portrait} alt={portraitAlt} width={96} height={120} />
      <div className="fbv2-stack">
        <Badge tone="primary">{nameEn}</Badge>
        <h3>
          <Link href={href}>{name}</Link>
        </h3>
        <p>{description}</p>
      </div>
    </Card>
  );
}
