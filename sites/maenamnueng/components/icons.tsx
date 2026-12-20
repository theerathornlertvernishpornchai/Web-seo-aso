import type { ReactNode } from "react";

export function Icon({
  children,
  className = "btn-icon",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {children}
    </svg>
  );
}

export function CopyIcon() {
  return (
    <Icon>
      <rect x="8.2" y="8.2" width="10.2" height="11.2" rx="1.6" />
      <path d="M15.4 8.2V6.6A1.6 1.6 0 0 0 13.8 5H6.6A1.6 1.6 0 0 0 5 6.6v8.8A1.6 1.6 0 0 0 6.6 17H8" />
    </Icon>
  );
}

export function CheckIcon() {
  return (
    <Icon>
      <path d="M5.5 12.4 9.6 16.4 18.5 7.6" />
    </Icon>
  );
}

export function ShareIcon() {
  return (
    <Icon>
      <circle cx="6.4" cy="12" r="2.1" />
      <circle cx="17.4" cy="6.6" r="2.1" />
      <circle cx="17.4" cy="17.4" r="2.1" />
      <path d="M8.3 11.1 15.4 7.5M8.3 12.9 15.4 16.5" />
    </Icon>
  );
}

export function BookmarkIcon({ filled = false }: { filled?: boolean }) {
  return (
    <Icon>
      <path
        d="M7.2 4.8h9.6A1.2 1.2 0 0 1 18 6v13.2l-6-3.3-6 3.3V6a1.2 1.2 0 0 1 1.2-1.2Z"
        fill={filled ? "currentColor" : "none"}
      />
    </Icon>
  );
}

export function SearchIcon() {
  return (
    <Icon>
      <circle cx="11" cy="11" r="6.25" />
      <path d="M16 16.5 20.2 20.7" />
    </Icon>
  );
}

export function DownloadIcon() {
  return (
    <Icon>
      <path d="M12 4.8v10.2M8.2 11.6 12 15.4l3.8-3.8" />
      <path d="M5.4 18.6h13.2" />
    </Icon>
  );
}

export function MapIcon() {
  return (
    <Icon>
      <path d="M12 20s6-5.2 6-9.2A6 6 0 0 0 6 10.8C6 14.8 12 20 12 20Z" />
      <circle cx="12" cy="10.6" r="1.8" />
    </Icon>
  );
}

export function ExternalIcon() {
  return (
    <Icon>
      <path d="M10 6.4H6.6A1.6 1.6 0 0 0 5 8v9.4A1.6 1.6 0 0 0 6.6 19H16a1.6 1.6 0 0 0 1.6-1.6V14" />
      <path d="M13.2 5h5.8v5.8M19 5l-8.2 8.2" />
    </Icon>
  );
}

export function ChevronLeftIcon() {
  return (
    <Icon>
      <path d="M14.4 6.2 8.8 12l5.6 5.8" />
    </Icon>
  );
}

export function ChevronRightIcon() {
  return (
    <Icon>
      <path d="M9.6 6.2 15.2 12l-5.6 5.8" />
    </Icon>
  );
}

export function ChevronDownIcon() {
  return (
    <Icon>
      <path d="M6.4 9.4 12 15l5.6-5.6" />
    </Icon>
  );
}

export function CloseIcon() {
  return (
    <Icon>
      <path d="M6 6 18 18M18 6 6 18" />
    </Icon>
  );
}

export function EyeIcon() {
  return (
    <Icon>
      <path d="M2.8 12s3.2-6.2 9.2-6.2S21.2 12 21.2 12s-3.2 6.2-9.2 6.2S2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.4" />
    </Icon>
  );
}

export function CalendarIcon() {
  return (
    <Icon>
      <rect x="4.5" y="6" width="15" height="13" rx="1.5" />
      <path d="M8 4.5v3M16 4.5v3M4.5 10h15" />
    </Icon>
  );
}

export function SparkleIcon() {
  return (
    <Icon>
      <path d="M12 3.8 13.5 9l5.2 1.5-5.2 1.5L12 17.2 10.5 12 5.3 10.5 10.5 9Z" />
      <path d="M18.2 15.4 18.8 17.4 20.8 18 18.8 18.6 18.2 20.6 17.6 18.6 15.6 18 17.6 17.4Z" />
    </Icon>
  );
}

export function TicketIcon() {
  return (
    <Icon>
      <path d="M4.8 8.2A1.6 1.6 0 0 1 6.4 6.6h11.2A1.6 1.6 0 0 1 19.2 8.2v1.6a1.8 1.8 0 0 0 0 3.6v1.6a1.6 1.6 0 0 1-1.6 1.6H6.4A1.6 1.6 0 0 1 4.8 15.4v-1.6a1.8 1.8 0 0 0 0-3.6Z" />
      <path d="M12 8.4v7.2" />
    </Icon>
  );
}

export function ImageIcon() {
  return (
    <Icon>
      <rect x="4.4" y="5.4" width="15.2" height="13.2" rx="1.6" />
      <circle cx="9" cy="10" r="1.4" />
      <path d="m7.2 16.4 3.2-3.4 2.4 2.4 2.2-2.6 2.8 3.6" />
    </Icon>
  );
}

export function BookIcon() {
  return (
    <Icon>
      <path d="M5.4 6.2h5.2A2.4 2.4 0 0 1 13 8.6V19a2.2 2.2 0 0 0-2.2-1.6H5.4Z" />
      <path d="M18.6 6.2h-5.2A2.4 2.4 0 0 0 11 8.6V19a2.2 2.2 0 0 1 2.2-1.6h5.4Z" />
    </Icon>
  );
}

export function CardsIcon() {
  return (
    <Icon>
      <rect x="7.4" y="4.6" width="9.4" height="13.4" rx="1.4" />
      <path d="M6.2 7.2 5 8.2v10.2A1.6 1.6 0 0 0 6.6 20h8.2" />
    </Icon>
  );
}

export function LinkIcon() {
  return (
    <Icon>
      <path d="M9.4 14.6 8 16a3.2 3.2 0 0 1-4.5-4.5l2.2-2.2A3.2 3.2 0 0 1 10.2 9" />
      <path d="M14.6 9.4 16 8a3.2 3.2 0 0 1 4.5 4.5l-2.2 2.2A3.2 3.2 0 0 1 13.8 15" />
      <path d="M9.6 14.4 14.4 9.6" />
    </Icon>
  );
}

export function HomeIcon() {
  return (
    <Icon>
      <path d="M4 10.8 12 4l8 6.8V20a1 1 0 0 1-1 1h-5.2v-5.6H10.2V21H5a1 1 0 0 1-1-1Z" />
    </Icon>
  );
}

export function ColorIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="6.4" />
    </Icon>
  );
}

export function RefreshIcon() {
  return (
    <Icon>
      <path d="M19.2 12a7.2 7.2 0 1 1-2.1-5.1" />
      <path d="M19.2 5.4v4.2h-4.2" />
    </Icon>
  );
}

export function StatsIcon() {
  return (
    <Icon>
      <path d="M5.4 18.4V11M12 18.4V6.2M18.6 18.4v-4.6" />
    </Icon>
  );
}

export function CompareIcon() {
  return (
    <Icon>
      <path d="M7.2 7.4h9.6M7.2 12h9.6M7.2 16.6h6.2" />
      <path d="M5 7.4h.1M5 12h.1M5 16.6h.1" />
    </Icon>
  );
}

export function GridIcon() {
  return (
    <Icon>
      <rect x="4.6" y="4.6" width="6.2" height="6.2" rx="1" />
      <rect x="13.2" y="4.6" width="6.2" height="6.2" rx="1" />
      <rect x="4.6" y="13.2" width="6.2" height="6.2" rx="1" />
      <rect x="13.2" y="13.2" width="6.2" height="6.2" rx="1" />
    </Icon>
  );
}

export function FlowerIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="2.1" />
      <path d="M12 5.2c1.4 1.8 1.4 3.6 0 5.2-1.4-1.6-1.4-3.4 0-5.2ZM12 13.6c1.4 1.6 1.4 3.4 0 5.2-1.4-1.8-1.4-3.6 0-5.2ZM5.2 12c1.8-1.4 3.6-1.4 5.2 0-1.6 1.4-3.4 1.4-5.2 0ZM13.6 12c1.6-1.4 3.4-1.4 5.2 0-1.8 1.4-3.6 1.4-5.2 0Z" />
    </Icon>
  );
}

export function LeafIcon() {
  return (
    <Icon>
      <path d="M6.2 16.8c6.8.4 11.2-4.2 11.8-11.2-6.8.4-11.4 4.6-11.8 11.2Z" />
      <path d="M8.4 14.6c2.2-2.4 4.8-4.2 8.2-5.4" />
    </Icon>
  );
}

export function ShieldIcon() {
  return (
    <Icon>
      <path d="M12 3.8 5 6.6v5.3c0 4 2.9 6.7 7 8.3 4.1-1.6 7-4.3 7-8.3V6.6Z" />
    </Icon>
  );
}

export function PersonIcon() {
  return (
    <Icon>
      <circle cx="12" cy="8.4" r="2.6" />
      <path d="M6.4 18.6c.8-3 2.8-4.6 5.6-4.6s4.8 1.6 5.6 4.6" />
    </Icon>
  );
}

export function SpeakerIcon() {
  return (
    <Icon>
      <path d="M4.4 9.6v4.8h3.1L12 18.2V5.8L7.5 9.6H4.4Z" />
      <path d="M15.2 9.2a3.4 3.4 0 0 1 0 5.6" />
      <path d="M17.6 7a6.2 6.2 0 0 1 0 10" />
    </Icon>
  );
}

export function StopIcon() {
  return (
    <Icon>
      <rect x="7" y="7" width="10" height="10" rx="1.4" fill="currentColor" stroke="none" />
    </Icon>
  );
}

export function LineIcon() {
  return (
    <Icon>
      <path d="M6.2 17.6 4.8 20.2l3.2-1.2A8.4 8.4 0 1 0 6.2 17.6Z" />
    </Icon>
  );
}

export function FacebookIcon() {
  return (
    <Icon>
      <path d="M14.4 8.2h2.2V5.4h-2.2A3.8 3.8 0 0 0 10.6 9v2H8.6v2.8h2v6.8h3.2v-6.8h2.4l.4-2.8h-2.8V9.2c0-.6.4-1 1-1Z" />
    </Icon>
  );
}
