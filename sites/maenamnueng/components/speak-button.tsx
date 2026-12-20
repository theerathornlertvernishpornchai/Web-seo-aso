"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { SpeakerIcon, StopIcon } from "@/components/icons";

const STOP_EVENT = "prayer-speech-stop";

function subscribeSpeech() {
  return () => {};
}

function speechSupported() {
  return "speechSynthesis" in window;
}

export function SpeakButton({
  text,
  label,
  iconOnly = true,
}: {
  text: string;
  label: string;
  iconOnly?: boolean;
}) {
  const [speaking, setSpeaking] = useState(false);
  const supported = useSyncExternalStore(subscribeSpeech, speechSupported, () => true);

  useEffect(() => {
    const stop = () => setSpeaking(false);
    window.addEventListener(STOP_EVENT, stop);
    return () => {
      window.removeEventListener(STOP_EVENT, stop);
      window.speechSynthesis?.cancel();
    };
  }, []);

  function toggle() {
    if (!supported) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      window.dispatchEvent(new Event(STOP_EVENT));
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    window.dispatchEvent(new Event(STOP_EVENT));
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "th-TH";
    utterance.rate = 0.92;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  }

  const detail = !supported
    ? "เบราว์เซอร์นี้ยังอ่านเสียงไม่ได้"
    : speaking
      ? "กำลังอ่านเป็นเสียงภาษาไทย กดหยุดอ่านเมื่อต้องการ"
      : "อ่านเนื้อหานี้เป็นเสียงภาษาไทย ใช้เสียงของเครื่องหรือเบราว์เซอร์";
  const detailId = `speak-detail-${label.replace(/[^\p{L}\p{N}]+/gu, "-")}`;
  const actionLabel = speaking ? "หยุดอ่าน" : "อ่านเสียง";

  return (
    <div className={iconOnly ? "speak-control is-icon" : "speak-control"}>
      <button
        type="button"
        className={iconOnly ? "icon-action speak-button" : "speak-button"}
        onClick={toggle}
        disabled={!supported}
        aria-pressed={speaking}
        aria-describedby={detailId}
        aria-label={speaking ? `หยุดอ่าน ${label}` : `อ่านเสียง ${label}`}
        title={supported ? actionLabel : "เบราว์เซอร์นี้ยังอ่านเสียงไม่ได้"}
      >
        {speaking ? <StopIcon /> : <SpeakerIcon />}
        {iconOnly ? null : <span>{actionLabel}</span>}
      </button>
      <p id={detailId} className={iconOnly ? "sr-only" : "speak-detail"}>
        {detail}
      </p>
    </div>
  );
}
