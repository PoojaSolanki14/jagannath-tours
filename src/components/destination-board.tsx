import { destinations } from "@/data/misc";

/** LED destination board, like the front of a Gujarat ST bus. Purely decorative. */
export function DestinationBoard() {
  const names = destinations.map((d) => d.name);
  const row = (
    <>
      {names.map((n) => (
        <span key={n} className="flex items-center gap-8 px-4">
          <span>{n}</span>
          <span className="text-[#ff7a1a]" aria-hidden="true">◆</span>
        </span>
      ))}
    </>
  );
  return (
    <div className="border-y-4 border-kumkum-dark bg-[#17110e]" aria-label={`We travel to: ${names.join(", ")}`}>
      <div className="flex items-stretch">
        <span className="relative z-10 flex shrink-0 items-center border-r-4 border-kumkum-dark bg-haldi px-3 font-hand text-base leading-tight font-bold text-kumkum-dark sm:px-5 sm:text-lg">
          Next stop
        </span>
        <div className="overflow-hidden py-3" aria-hidden="true">
          <div className="marquee led flex w-max font-mono text-lg font-bold tracking-[0.18em] whitespace-nowrap uppercase sm:text-xl">
            {row}
            {row}
          </div>
        </div>
      </div>
    </div>
  );
}
