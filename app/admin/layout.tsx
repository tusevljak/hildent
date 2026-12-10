import { Fira_Sans } from "next/font/google";
import "../globals.css";

// Admin ima svoj root layout (sajt je pod app/[lang]/ sa svojim <html lang>).
const firaSans = Fira_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-fira",
});

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr" className={firaSans.variable}>
      <body>{children}</body>
    </html>
  );
}
