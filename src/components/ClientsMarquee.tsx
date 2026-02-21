"use client";

import Image from "next/image";

interface Client {
  name: string;
  logo?: string;
}

const clients: Client[] = [
  { name: "SQUARE", logo: "https://www.google.com/s2/favicons?domain=squaregroup.com&sz=128" },
  { name: "BEXIMCO", logo: "https://www.google.com/s2/favicons?domain=beximco.com&sz=128" },
  { name: "MGI", logo: "https://www.google.com/s2/favicons?domain=mgi.org&sz=128" },
  { name: "AKIJ GROUP", logo: "https://www.google.com/s2/favicons?domain=akijgroup.co&sz=128" },
  { name: "INCEPTA", logo: "https://www.google.com/s2/favicons?domain=inceptapharma.com&sz=128" },
  { name: "RUPAYAN", logo: "https://www.google.com/s2/favicons?domain=rupayangroup.com&sz=128" },
  { name: "METROCEM", logo: "https://www.google.com/s2/favicons?domain=metrocem.com&sz=128" },
  { name: "NOMAN GROUP", logo: "https://www.google.com/s2/favicons?domain=nomangroup.com&sz=128" },
  { name: "APEX", logo: "https://www.google.com/s2/favicons?domain=apexfootwearltd.com&sz=128" },
  { name: "SIKDER GROUP", logo: "https://www.google.com/s2/favicons?domain=sikdergroup.com&sz=128" },
  { name: "ICDDR,B", logo: "https://www.google.com/s2/favicons?domain=icddrb.org&sz=128" },
  { name: "ANANTA", logo: "https://www.google.com/s2/favicons?domain=anantabd.com&sz=128" },
  { name: "DOREEN POWER", logo: "https://www.google.com/s2/favicons?domain=doreenpower.com&sz=128" },
  { name: "DESHBANDHU", logo: "https://www.google.com/s2/favicons?domain=deshbandhugroup.com&sz=128" },
  { name: "BEST WESTERN", logo: "https://www.google.com/s2/favicons?domain=bestwestern.com&sz=128" },
  { name: "ZAMAN GROUP" },
  { name: "CPDL" },
  { name: "ABED TEXTILE" },
  { name: "FOUR H GROUP" },
  { name: "GALAXY" },
  { name: "ARCO" },
  { name: "AKCL" },
  { name: "VENTURA" },
  { name: "MODERN HERBAL" },
  { name: "MASHUD AGRO" },
  { name: "CUBE HOLDINGS" },
  { name: "BARNALI" },
];

function ClientLogo({ client }: { client: Client }) {
  if (client.logo) {
    return (
      <img
        src={client.logo}
        alt={client.name}
        width={28}
        height={28}
        className="rounded"
        loading="lazy"
      />
    );
  }
  return (
    <div className="w-7 h-7 bg-accent/30 rounded flex items-center justify-center text-accent text-xs font-bold flex-shrink-0">
      {client.name.charAt(0)}
    </div>
  );
}

export default function ClientsMarquee() {
  const doubled = [...clients, ...clients];

  return (
    <section className="py-16 bg-primary overflow-hidden border-t border-white/5 relative z-10">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="text-center">
          <span className="text-accent font-bold tracking-widest uppercase text-sm">
            Trusted By Industry Leaders
          </span>
          <h3 className="text-2xl font-bold text-white mt-2">Our Valued Clients</h3>
        </div>
      </div>

      {/* Row 1 */}
      <div className="relative w-full overflow-hidden mb-4">
        <div className="flex whitespace-nowrap animate-marquee gap-6 items-center">
          {doubled.slice(0, doubled.length / 2).map((client, i) => (
            <div
              key={`r1-${i}`}
              className="flex-shrink-0 flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-5 py-3 transition cursor-pointer group"
            >
              <ClientLogo client={client} />
              <span className="text-white/40 font-bold text-sm uppercase tracking-wider group-hover:text-accent transition">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - reverse direction */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex whitespace-nowrap gap-6 items-center"
          style={{ animation: "marquee 25s linear infinite reverse" }}
        >
          {doubled.slice(doubled.length / 2).map((client, i) => (
            <div
              key={`r2-${i}`}
              className="flex-shrink-0 flex items-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl px-5 py-3 transition cursor-pointer group"
            >
              <ClientLogo client={client} />
              <span className="text-white/40 font-bold text-sm uppercase tracking-wider group-hover:text-accent transition">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
