"use client";

import Form from "next/form";
import { useFormStatus } from "react-dom";
import { Button, Select, Skeleton } from "@/components/v2";
import type { Option } from "@/lib/archive";

type Props = {
  month: string;
  draw: string;
  monthOptions: Option[];
  drawOptions: Option[];
  active: boolean;
};

function Actions({ active }: { active: boolean }) {
  const { pending } = useFormStatus();
  return (
    <>
      <div className="fbv2-archive-form-actions">
        <Button type="submit" disabled={pending}>
          {pending ? "กำลังโหลด…" : "แสดงผล"}
        </Button>
        {active ? (
          <Button href="/archive" variant="ghost">
            ล้างตัวกรอง
          </Button>
        ) : null}
      </div>
      <div className="fbv2-archive-pending">{pending ? <Skeleton label="กำลังโหลดผลย้อนหลัง" /> : null}</div>
    </>
  );
}

export function ArchiveFilterForm({ month, draw, monthOptions, drawOptions, active }: Props) {
  return (
    <Form action="/archive" className="fbv2-archive-form">
      <Select id="archive-month" name="month" label="เดือน" defaultValue={month} options={[{ value: "", label: "ทุกเดือน" }, ...monthOptions]} />
      <Select id="archive-draw" name="draw" label="งวดวันที่" defaultValue={draw} options={[{ value: "", label: "ทุกงวด" }, ...drawOptions]} />
      <Actions active={active} />
    </Form>
  );
}
