import { notFound } from "next/navigation";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import ChatStory from "@/components/chat/ChatStory";
import Features from "@/components/features/Features";
import HowItWorks from "@/components/how/HowItWorks";
import WhyCollage from "@/components/why/WhyCollage";
import Faq from "@/components/faq/Faq";
import Footer from "@/components/footer/Footer";
import { getDictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/config";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <main>
      <Hero lang={lang} dict={dict.hero} />
      <About dict={dict.about} />
      <ChatStory dict={dict.chat} />
      <Features dict={dict.features} lang={lang} />
      <HowItWorks dict={dict.how} />
      <WhyCollage dict={dict.why} />
      <Faq dict={dict.faq} />
      <Footer dict={dict.footer} lang={lang} />
    </main>
  );
}
