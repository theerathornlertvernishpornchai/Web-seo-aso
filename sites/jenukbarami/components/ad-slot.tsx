export function AdSlot({ slot }: { slot: string }) {
  return (
    <aside className="ad-slot" data-ad-slot={slot} aria-label={`พื้นที่โฆษณา ${slot}`}>
      <span>พื้นที่โฆษณา</span>
      <span className="sr-only">ตำแหน่ง {slot} แยกจากเนื้อหา</span>
    </aside>
  );
}
