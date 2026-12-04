export default function Loading() {
  return (
    <div className="route-loader" role="status" aria-live="polite">
      <div>
        <strong>แม่น้ำหนึ่ง</strong>
        <p className="mt-2 text-sm text-charcoal/60">กำลังเปิดหน้านี้</p>
        <div className="loader-bar" aria-hidden>
          <i />
        </div>
      </div>
    </div>
  );
}
