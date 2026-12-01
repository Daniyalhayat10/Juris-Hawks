const ITEMS = [
  "Criminal defence",
  "Cyber crime",
  "Constitutional petitions",
  "Corporate advice",
  "Tax",
  "Banking",
  "Family",
  "Civil",
];

export default function Ticker() {
  const row = (
    <div className="flex shrink-0 items-center">
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center">
          <span className="display px-8 text-[clamp(2.2rem,5vw,4.2rem)] italic text-ink/85">{t}</span>
          <span aria-hidden className="h-2 w-2 rotate-45 rounded-[2px] bg-accent" />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="overflow-hidden border-y border-line bg-white py-7">
      <div className="marquee-track">
        {row}
        {row}
      </div>
    </div>
  );
}
