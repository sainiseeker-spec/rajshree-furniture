import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Collection from "@/components/Collection";
import Categories from "@/components/Categories";
import Showroom from "@/components/Showroom";
import Finishes from "@/components/Finishes";
import Rooms from "@/components/Rooms";
import WhyUs from "@/components/WhyUs";
import Testimonials from "@/components/Testimonials";
import Stats from "@/components/Stats";
import Visit from "@/components/Visit";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <Collection />
      <Categories />
      <Showroom />
      <Finishes />
      <Rooms />
      <WhyUs />
      <Testimonials />
      <Stats />
      <Visit />
      <Contact />
    </>
  );
}
