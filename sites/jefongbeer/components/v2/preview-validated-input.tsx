"use client";

import { useState } from "react";
import { Input } from "@/components/v2/input";

export function PreviewValidatedInput() {
  const [value, setValue] = useState("12");
  const [touched, setTouched] = useState(true);
  const invalid = !/^\d{6}$/.test(value);
  const error = touched && invalid ? "กรอกเลขสลากเป็นตัวเลขให้ครบ 6 หลัก" : undefined;

  return (
    <Input
      id="preview-ticket-live"
      name="preview-ticket-live"
      label="เลขสลากสำหรับตรวจสถานะ Error"
      inputMode="numeric"
      maxLength={6}
      value={value}
      hint="ตัวอย่างนี้ใช้ตรวจข้อความแจ้งเตือนเมื่อกรอกไม่ครบ 6 หลัก"
      error={error}
      onChange={(event) => setValue(event.target.value.replace(/\D/g, "").slice(0, 6))}
      onBlur={() => setTouched(true)}
    />
  );
}
