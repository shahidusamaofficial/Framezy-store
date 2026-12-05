import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import { Sofa, BedDouble, Baby, Briefcase, UtensilsCrossed } from "lucide-react";

const ROOM_ICONS = {
  "living-room": Sofa,
  bedroom: BedDouble,
  "kids-room": Baby,
  office: Briefcase,
  "dining-room": UtensilsCrossed,
};

export default function RoomGrid({ rooms }) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
      <div className="mb-10">
        <p className="mb-2 text-xs uppercase tracking-[0.25em] text-gold">Shop by space</p>
        <h2 className="font-display text-3xl text-cream md:text-4xl">Find Frames for Your Room</h2>
        <p className="mt-2 max-w-xl text-sm text-cream/60">
          Not sure where to start? Browse by the room you're decorating instead of by style.
        </p>
      </div>

      <RevealGroup className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {rooms.map((room) => {
          const Icon = ROOM_ICONS[room.slug];
          return (
            <RevealItem key={room.slug}>
            <Link
              href={`/shop?room=${room.slug}`}
              className="glass group relative flex h-full flex-col items-center gap-3 overflow-hidden rounded-2xl px-4 py-8 text-center transition-all duration-500 hover:-translate-y-2 hover:border-gold/25 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-br from-gold/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold/10 text-gold transition-all duration-500 group-hover:scale-110 group-hover:rotate-[-6deg] group-hover:bg-gold group-hover:text-ink">
                {Icon && <Icon size={24} />}
              </span>
              <span className="relative font-display text-base text-cream transition-transform duration-300 group-hover:translate-y-0.5">{room.name}</span>
            </Link>
            </RevealItem>
          );
        })}
      </RevealGroup>
    </section>
  );
}
