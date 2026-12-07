import type { Metadata } from "next";
import { Newsreader } from "next/font/google";

const serif = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Zecosia | Dolabındakiyle her gün daha iyi giyin",
  description: "Zecosia dolabındaki parçalardan, gününe ve tarzına göre kombin hazırlayan kişisel stil asistanı.",
};

export default function V2Layout({ children }: { children: React.ReactNode }) {
  return <div className={`${serif.variable} bg-white text-[#111]`}>{children}</div>;
}
