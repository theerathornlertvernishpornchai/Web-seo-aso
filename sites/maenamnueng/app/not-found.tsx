import Link from "next/link";
import { Container } from "@/components/ui";

export const metadata = {
  title: "ไม่พบหน้านี้",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Container className="pt-6 pb-16">
      <p className="text-xs tracking-[0.22em] text-gold uppercase">404</p>
      <h1 className="mt-3 text-4xl font-semibold text-burgundy">ไม่พบหน้านี้</h1>
      <p className="mt-4 max-w-lg leading-8 text-charcoal/75">
        ที่อยู่นี้อาจถูกย้ายหรือยังไม่มีในคลัง กลับไปหน้าแรกหรือใช้ช่องค้นหาได้
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="inline-flex h-12 items-center justify-center bg-ruby px-6 text-sm text-ivory">
          หน้าแรก
        </Link>
        <Link
          href="/search"
          className="inline-flex h-12 items-center justify-center border border-burgundy px-6 text-sm text-burgundy"
        >
          ค้นหาข้อมูล
        </Link>
      </div>
    </Container>
  );
}
