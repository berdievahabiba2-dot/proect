import { initials, pickColor } from "@/lib/format";

const colors = [
  "bg-brand-100 text-brand-700",
  "bg-mist-300 text-mist-700",
  "bg-sand-100 text-sand-700",
  "bg-sage-100 text-sage-700",
  "bg-lilac-100 text-lilac-700",
];

type Props = {
  name: string;
  size?: number;
};

export default function UserAvatar({ name, size = 28 }: Props) {
  return (
    <span
      title={name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-white font-bold ${pickColor(name, colors)}`}
      style={{ width: size, height: size, fontSize: Math.max(10, Math.round(size * 0.38)) }}
    >
      {initials(name)}
    </span>
  );
}

export function UserAvatarGroup({ names, size = 28 }: { names: string[]; size?: number }) {
  return (
    <span className="inline-flex items-center">
      {names.slice(0, 4).map((name, index) => (
        <span key={name + index} className={index > 0 ? "-ml-2" : ""}>
          <UserAvatar name={name} size={size} />
        </span>
      ))}
    </span>
  );
}