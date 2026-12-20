type Props = {
  label?: string;
};

export function Skeleton({ label = "กำลังโหลด" }: Props) {
  return (
    <div className="fbv2-skeleton" role="status" aria-live="polite" aria-label={label}>
      <span />
      <span />
      <span />
    </div>
  );
}
