import Hero from "@/components/v2/Hero";
import V2Page from "@/components/v2/V2Page";

/** Varyant A: koyu, fotoğraflı hero. Video varyantı: /v2/video */
export default function Page() {
  return <V2Page hero={<Hero />} heroTone="dark" />;
}
