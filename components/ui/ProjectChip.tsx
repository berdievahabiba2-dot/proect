const colors = {
  WEB: "bg-brand-50 text-brand-600",
  MOB: "bg-mist-100 text-mist-700",
  API: "bg-sage-50 text-sage-700",
  DES: "bg-sand-50 text-sand-700",
};

export type ProjectCode = keyof typeof colors;

export default function ProjectChip({ code }: { code: ProjectCode }) {
  return <span className={`shrink-0 rounded-md px-[7px] py-[3px] text-[11px] font-bold tracking-wide ${colors[code]}`}>{code}</span>;
}