"use client";

import { useSyncExternalStore } from "react";
import { BookmarkIcon } from "@/components/icons";

const storageKey = "mn-bookmarks";
const changeEvent = "mn-bookmarks";

function readBookmarks() {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function subscribe(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(changeEvent, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(changeEvent, onStoreChange);
  };
}

export function BookmarkButton({ id, iconOnly = false }: { id: string; iconOnly?: boolean }) {
  const saved = useSyncExternalStore(
    subscribe,
    () => readBookmarks().includes(id),
    () => false,
  );

  function toggle() {
    const current = readBookmarks();
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    localStorage.setItem(storageKey, JSON.stringify(next));
    window.dispatchEvent(new Event(changeEvent));
  }

  const label = saved ? "บันทึกแล้ว" : "บันทึกไว้ดูภายหลัง";

  return (
    <button
      type="button"
      className={iconOnly ? "icon-action" : "btn-ghost"}
      onClick={toggle}
      aria-pressed={saved}
      aria-label={label}
      title={label}
    >
      <BookmarkIcon filled={saved} />
      {iconOnly ? null : label}
    </button>
  );
}
