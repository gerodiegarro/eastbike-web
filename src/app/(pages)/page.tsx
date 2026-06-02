"use client";



import { Header } from "@/components/pages/Layout/Header";
import { Hero } from "@/components/pages/landingpage/Hero";
import { Story } from "@/components/pages/landingpage/Story";
import { Mission } from "@/components/pages/landingpage/Mission";
import { Features } from "@/components/pages/landingpage/Features";
import { Newsletter } from "@/components/pages/landingpage/Newsletter";
import { Footer } from "@/components/pages/Layout/Footer";



export default function Home() {

  return (
    <div>
      <div>
        <Hero />
      </div>
      <div>
        <Story />
      </div>
      <div>
        <Mission />
      </div>
      <div>
        <Features />
      </div>
      <div>
        <Newsletter />
      </div>

    </div >
  );
}
