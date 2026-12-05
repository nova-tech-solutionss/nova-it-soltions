import Image from "next/image";
import { Network } from "lucide-react";
import { technologyById, type TechnologyId } from "@/lib/technology-ecosystem";

export default function TechnologyLogo({ id, compact = false }: { id: TechnologyId; compact?: boolean }) {
  const technology = technologyById[id];
  const logoWidth = id === "google-workspace" ? compact ? 12 : 18 : id === "telnyx" ? compact ? 10 : 14 : compact ? 5 : 7;
  return (
    <span className={`inline-flex min-w-0 items-center ${compact ? "gap-1.5 text-[11px]" : "gap-2 text-xs"} font-medium leading-4 text-slate-800`} title={`${technology.name}: ${technology.description}`}>
      <span aria-hidden="true" className={`flex shrink-0 items-center justify-center ${compact ? "h-5" : "h-7"}`} style={{ width: `${logoWidth * 0.25}rem` }}>
        {technology.logo ? <Image src={technology.logo} width={80} height={28} alt="" aria-hidden="true" unoptimized className={`${compact ? "h-4" : "h-5"} w-full object-contain`} /> : <Network className={`${compact ? "h-4 w-4" : "h-5 w-5"} text-blue-700`} />}
      </span>
      <span>{technology.name}</span>
    </span>
  );
}
