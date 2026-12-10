import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { enSegmentToFolder, folderToEnSegment } from "@/lib/i18n";

// Srpski je podrazumevan i ide BEZ prefiksa (/o-nama), engleski ima /en i svoje adrese (/en/about).
// Stranice fizički žive u app/[lang]/<folder>, pa ovde prevodimo javnu adresu u internu.
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const segs = url.pathname.split("/").filter(Boolean);
  const [first, second, ...rest] = segs;

  // /sr/... -> kanonska adresa bez prefiksa
  if (first === "sr") {
    url.pathname = "/" + segs.slice(1).join("/");
    return NextResponse.redirect(url, 308);
  }

  if (first === "en") {
    // /en/o-nama -> /en/about (samo jedna javna engleska adresa)
    if (second && folderToEnSegment[second]) {
      url.pathname = "/" + ["en", folderToEnSegment[second], ...rest].join("/");
      return NextResponse.redirect(url, 308);
    }
    // /en/about -> interno app/[lang]/o-nama
    if (second && enSegmentToFolder[second]) {
      url.pathname = "/" + ["en", enSegmentToFolder[second], ...rest].join("/");
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  // Sve ostalo je srpski: /o-nama -> interno /sr/o-nama
  url.pathname = "/sr" + (url.pathname === "/" ? "" : url.pathname);
  return NextResponse.rewrite(url);
}

export const config = {
  // Ne diramo API, admin, Next interne fajlove i statičke fajlove (sve sa tačkom: slike, robots.txt, sitemap.xml...)
  matcher: ["/((?!api|admin|_next|.*\\..*).*)"],
};
