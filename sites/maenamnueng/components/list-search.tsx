"use client";

import { SearchIcon } from "@/components/icons";

export function ListSearch({
  id,
  label,
  placeholder,
  value,
  onChange,
  resultCount,
  totalCount,
}: {
  id: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
  totalCount: number;
}) {
  return (
    <div className="list-search">
      <label className="list-search-label" htmlFor={id}>
        {label}
      </label>
      <div className="list-search-row">
        <input
          id={id}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="list-search-input"
        />
        <button type="button" className="list-search-btn" onClick={() => onChange(value.trim())}>
          <SearchIcon />
          ค้นหา
        </button>
      </div>
      <p className="list-search-count" aria-live="polite">
        {value.trim() ? `พบ ${resultCount} จาก ${totalCount} รายการ` : `แสดงทั้งหมด ${totalCount} รายการ`}
      </p>
    </div>
  );
}
