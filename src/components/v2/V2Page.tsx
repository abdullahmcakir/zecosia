import type { ReactNode } from "react";
import Header from "./Header";
import Services from "./Services";
import Approach from "./Approach";
import Steps from "./Steps";
import StoriesV2 from "./StoriesV2";
import Faq from "./Faq";
import Closing from "./Closing";

/** /v2 varyantlarının ortak gövdesi; sadece hero değişir. */
export default function V2Page({ hero, heroTone }: { hero: ReactNode; heroTone: "dark" | "light" }) {
  return (
    <>
      <Header heroTone={heroTone} />
      <main>
        {hero}
        <Services />
        <Approach />
        <Steps />
        <StoriesV2 />
        <Faq />
      </main>
      <Closing />
    </>
  );
}
