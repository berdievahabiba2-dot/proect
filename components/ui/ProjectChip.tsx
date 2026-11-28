import { pickColor } from "@/lib/format";

const colors = ["bg-brand-50 text-brand-600", "bg-mist-100 text-mist-700", "bg-sage-50 text-sage-700", "bg-sand-50 text-sand-700"];

export type ProjectCode = string;

export default function ProjectChip({ code }: { code: ProjectCode }) {
  return <span className={`shrink-0 rounded-md px-[7px] py-[3px] text-[11px] font-bold tracking-wide ${pickColor(code, colors)}`}>{code}</span>;
}