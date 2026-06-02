import { Hero } from "@/components/pages/landingpage/Hero";
import { Story } from "@/components/pages/landingpage/Story";
import { Mission } from "@/components/pages/landingpage/Mission";
import { Features } from "@/components/pages/landingpage/Features";
import { Newsletter } from "@/components/pages/landingpage/Newsletter";

export default function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <Mission />
      <Features />
      <Newsletter />
    </main>
  );
}
