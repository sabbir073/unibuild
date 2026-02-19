"use client";

// Single scrolling row, exactly matching the HTML
const clients = [
  "SQUARE",
  "BEXIMCO",
  "MGI",
  "AKIJ GROUP",
  "WALTON",
  "PRAN",
  "BASHUNDHARA",
  "OTOBI",
  "SQUARE",
];

export default function ClientsMarquee() {
  // Duplicate for seamless loop
  const doubled = [...clients, ...clients];

  return (
    <section className="py-12 bg-primary overflow-hidden border-t border-white/5 relative z-10">
      <div className="relative w-full overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee gap-24 items-center">
          {doubled.map((client, i) => (
            <span
              key={i}
              className="text-white/30 font-bold text-3xl uppercase tracking-widest hover:text-accent cursor-pointer transition flex-shrink-0"
            >
              {client}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
