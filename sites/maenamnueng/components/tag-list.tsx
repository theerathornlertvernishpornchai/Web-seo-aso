import Link from "next/link";
import { tagPath } from "@/lib/tags";

export function TagList({ tags }: { tags: string[] }) {
  if (tags.length === 0) return null;
  return (
    <ul className="tag-list">
      {tags.map((tag) => (
        <li key={tag}>
          <Link href={tagPath(tag)}>#{tag}</Link>
        </li>
      ))}
    </ul>
  );
}
