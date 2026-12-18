import HomepageHero from "@/components/hero/HomepageHero";
import CarrouselBanner from "@/components/home/CarrouselBanner";
import Image from "next/image";

export default function Home() {
  return(
    <div> 
      <HomepageHero/>
      <CarrouselBanner/>
    </div>
  );
}
