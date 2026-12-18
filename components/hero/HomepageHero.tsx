import Image from "next/image";
import React from "react";

function HomepageHero() {
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/assets/hero/wafflencoffeeHero.mp4" type="video/mp4" />
      </video>
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        {/* <h1 className="text-5xl font-bold md:text-7xl font-fami-grotesk text-[#F9E4B7]">WafflenCoffee.com</h1> */}
        <Image
        src="/assets/hero/WafflenCoffeeLogoHero.png"
        alt="WafflenCoffee.com"
        height={1000}
        width={1000}
        className="aspect-auto w-1/2 mt-auto mb-20"/>
      </div>
    </div>
  );
}

export default HomepageHero;
