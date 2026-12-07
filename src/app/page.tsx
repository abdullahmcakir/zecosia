import Navbar from "@/components/Navbar";
import Hero from "@/components/hero/Hero";
import Features from "@/components/features/Features";
import Stories from "@/components/stories/Stories";
import Showcase from "@/components/showcase/Showcase";
import Solutions from "@/components/solutions/Solutions";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Solutions />
        <Stories />
      </main>
    </>
  );
}
