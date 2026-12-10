import { notFound } from "next/navigation";

// Svaka nepoznata adresa (npr. /nesto ili /en/something) završi ovde i dobije
// lepu 404 stranicu unutar sajta (app/[lang]/not-found.tsx), na pravom jeziku.
export const dynamicParams = true;

export default function CatchAll() {
  notFound();
}
