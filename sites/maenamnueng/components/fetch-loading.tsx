export function FetchStatus({ label }: { label: string }) {
  return (
    <p className="fetch-status" role="status" aria-live="polite">
      <span className="fetch-spinner" aria-hidden />
      {label}
    </p>
  );
}

export function LotterySkeleton() {
  return (
    <div className="fetch-block" aria-busy="true">
      <FetchStatus label="กำลังดึงผลหวยจากสำนักงานสลากกินแบ่งรัฐบาล" />
      <div className="home-lottery-dates">
        <span className="fetch-bone" />
        <span className="fetch-bone" />
      </div>
      <div className="fetch-bone fetch-bone-lead" />
      <div className="home-lottery-nums">
        <span className="fetch-bone" />
        <span className="fetch-bone" />
        <span className="fetch-bone" />
        <span className="fetch-bone" />
      </div>
    </div>
  );
}

export function GuideCardSkeleton({ label }: { label?: string }) {
  return (
    <article className="guide-review-card fetch-block" aria-busy="true">
      <FetchStatus label={label ? `กำลังดึงผลงวด ${label}` : "กำลังดึงผลจากสำนักงานสลากกินแบ่งรัฐบาล"} />
      <div className="guide-review-grid">
        <span className="fetch-bone fetch-bone-card" />
        <span className="fetch-bone fetch-bone-card" />
      </div>
    </article>
  );
}

export function GuideReviewSkeleton() {
  return (
    <div className="fetch-block" aria-busy="true">
      <FetchStatus label="กำลังเตรียมงวดที่จะเทียบกับแนวทาง" />
      <div className="guide-review-list">
        <GuideCardSkeleton />
        <GuideCardSkeleton />
      </div>
    </div>
  );
}

export function NewsSkeleton() {
  return (
    <div className="fetch-block" aria-busy="true">
      <FetchStatus label="กำลังโหลดข่าวสาร" />
      <div className="news-grid mt-5">
        <span className="fetch-bone fetch-bone-news" />
        <span className="fetch-bone fetch-bone-news" />
        <span className="fetch-bone fetch-bone-news" />
        <span className="fetch-bone fetch-bone-news" />
      </div>
    </div>
  );
}

export function DailySkeleton() {
  return (
    <div className="fetch-block py-4" aria-busy="true">
      <FetchStatus label="กำลังโหลดมงคลประจำวัน" />
      <div className="fetch-daily">
        <span className="fetch-bone fetch-bone-daily" />
        <span className="fetch-bone fetch-bone-daily" />
        <span className="fetch-bone fetch-bone-daily" />
      </div>
    </div>
  );
}

export function ResultsSkeleton() {
  return (
    <div className="fetch-block mt-8" aria-busy="true">
      <FetchStatus label="กำลังดึงผลสลากจากสำนักงานสลากกินแบ่งรัฐบาล" />
      <span className="fetch-bone fetch-bone-lead" />
      <div className="home-lottery-nums">
        <span className="fetch-bone" />
        <span className="fetch-bone" />
        <span className="fetch-bone" />
      </div>
    </div>
  );
}
