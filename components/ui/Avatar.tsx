const people = {
  FR: { name: "Fotima R.", color: "bg-brand-100 text-brand-700" },
  AK: { name: "Aziz K.", color: "bg-mist-300 text-mist-700" },
  MS: { name: "Madina S.", color: "bg-sand-100 text-sand-700" },
  RN: { name: "Rustam N.", color: "bg-sage-100 text-sage-700" },
  ZT: { name: "Zarina T.", color: "bg-brand-50 text-brand-700" },
  DK: { name: "Daler K.", color: "bg-lilac-100 text-lilac-700" },
};

export type Person = keyof typeof people;

type Props = {
  code: Person;
  size?: number;
};

export default function Avatar({ code, size = 28 }: Props) {
  return (
    <span
      title={people[code].name}
      className={`inline-flex shrink-0 items-center justify-center rounded-full border-2 border-white font-bold ${people[code].color}`}
      style={{ width: size, height: size, fontSize: Math.max(10, Math.round(size * 0.38)) }}
    >
      {code}
    </span>
  );
}

export function AvatarGroup({ codes, size = 28 }: { codes: Person[]; size?: number }) {
  return (
    <span className="inline-flex items-center">
      {codes.map((code, index) => (
        <span key={code} className={index > 0 ? "-ml-2" : ""}>
          <Avatar code={code} size={size} />
        </span>
      ))}
    </span>
  );
}