export default function ErrorText({ error }: { error: Error | null | undefined }) {
  if (!error) return null;
  return <p className="text-[13px] font-medium text-clay-700">{error.message}</p>;
}