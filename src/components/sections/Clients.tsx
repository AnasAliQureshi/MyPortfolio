import { clients } from "@/data/career";

export function Clients() {
  return (
    <section aria-labelledby="clients-title" className="shell">
      <div className="grid items-baseline gap-x-12 gap-y-5 border-t border-line py-10 lg:grid-cols-12">
        <h2 id="clients-title" className="text-ash lg:col-span-3">
          Among the 30+ firms running systems I built
        </h2>
        <ul className="title flex flex-wrap justify-between gap-x-8 gap-y-3 whitespace-nowrap xl:text-lg lg:col-span-9">
          {clients.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
