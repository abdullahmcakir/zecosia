import HeroVideo from "@/components/v2/HeroVideo";
import V2Page from "@/components/v2/V2Page";

/** Varyant B: açık zeminli, dikey videolu hero. Fotoğraflı varyant: /v2 */
export default function Page() {
  return <V2Page hero={<HeroVideo />} heroTone="light" />;
}
