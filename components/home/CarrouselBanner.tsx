"use client";
import React, { ReactNode } from "react";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";

const autoplay = Autoplay({
  delay: 5000,
  stopOnInteraction: true,
});

const Banners = [
  { image: "/assets/carrousel/banner-1.jpg", alt: "coffee" },
  { image: "/assets/carrousel/banner-2.jpg", alt: "Hot picks waffles" },
  { image: "/assets/carrousel/banner-3.jpg", alt: "rewards" },
];

function CarrouselBanner() {
  return (
    <section className="">
      <Carousel options={{ loop: true }}>
        {Banners.map((banner, index) => (
          <CarouselSlide key={index}>
            <div>
              <Image
                alt={banner.alt}
                src={banner.image}
                height={1000}
                width={1000}
                className="aspect-auto w-screen"
              />
            </div>
          </CarouselSlide>
        ))}
      </Carousel>
    </section>
  );
}

export default CarrouselBanner;

function CarouselSlide({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-w-0 shrink-0 grow-0${className}`}>{children}</div>
  );
}

function Carousel({
  children,
  options = {},
}: {
  children: React.ReactNode;
  options: object;
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
      ...options,
    },
    [autoplay],
  );

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [snapCount, setSnapCount] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    setSnapCount(emblaApi.scrollSnapList().length);
    onSelect();

    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative w-full">
      {/* Carousel viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        {/* Carousel track */}
        <div className="flex touch-pan-y">{children}</div>
      </div>

      {/* Navigation */}
      <div className="absolute bottom-15 left-1/2 flex items-center justify-between mx-auto">
        <div className="flex gap-2.5">
          {Array.from({ length: snapCount }).map((_, index) => (
            <button
              key={index}
              onClick={() => emblaApi?.scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={selectedIndex === index ? "true" : undefined}
              className={`cursor-pointer rounded-full transition-all ${
                selectedIndex === index
                  ? "w-4 h-4 bg-[#F39406]"
                  : "w-4 h-4 bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="absolute top-1/2 w-full px-10">
        <div className="flex justify-between">
          <button
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous slide"
            className="relative flex h-20 w-20 items-center justify-center"
          >
            <FaArrowLeft className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-black" />
            <svg
              id="svg-2"
              viewBox="290 350 150 100"
              className="h-full w-full"
            >
              <path
                fill="#F9E4B7"
                d="M 367.426 333.5 L 371.774 333.5 L 385.353 356.661 A 44.8 44.8 0 0 1 388.116 357.805 L 414.096 351.03 L 417.17 354.104 L 410.395 380.084 A 44.8 44.8 0 0 1 411.539 382.847 L 434.7 396.426 L 434.7 400.774 L 411.539 414.353 A 44.8 44.8 0 0 1 410.395 417.116 L 417.17 443.096 L 414.096 446.17 L 388.116 439.395 A 44.8 44.8 0 0 1 385.353 440.539 L 371.774 463.7 L 367.426 463.7 L 353.847 440.539 A 44.8 44.8 0 0 1 351.084 439.395 L 325.104 446.17 L 322.03 443.096 L 328.805 417.116 A 44.8 44.8 0 0 1 327.661 414.353 L 304.5 400.774 L 304.5 396.426 L 327.661 382.847 A 44.8 44.8 0 0 1 328.805 380.084 L 322.03 354.104 L 325.104 351.03 L 351.084 357.805 A 44.8 44.8 0 0 1 353.847 356.661 Z M 369.6 398.6 A 0 0 0 0 0 369.6 398.6 A 0 0 0 0 0 369.6 398.6"
                className=""
              />
            </svg>
            
          </button>

          <button
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next slide"
            className="relative flex h-20 w-20 items-center justify-center"
          >
            <FaArrowRight className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 text-black"/>
            <svg
              id="svg-1"
              viewBox="290 350 150 100"
              className="w-full h-full"
            >
              <path
                fill="#F9E4B7"
                d="M 367.426 333.5 L 371.774 333.5 L 385.353 356.661 A 44.8 44.8 0 0 1 388.116 357.805 L 414.096 351.03 L 417.17 354.104 L 410.395 380.084 A 44.8 44.8 0 0 1 411.539 382.847 L 434.7 396.426 L 434.7 400.774 L 411.539 414.353 A 44.8 44.8 0 0 1 410.395 417.116 L 417.17 443.096 L 414.096 446.17 L 388.116 439.395 A 44.8 44.8 0 0 1 385.353 440.539 L 371.774 463.7 L 367.426 463.7 L 353.847 440.539 A 44.8 44.8 0 0 1 351.084 439.395 L 325.104 446.17 L 322.03 443.096 L 328.805 417.116 A 44.8 44.8 0 0 1 327.661 414.353 L 304.5 400.774 L 304.5 396.426 L 327.661 382.847 A 44.8 44.8 0 0 1 328.805 380.084 L 322.03 354.104 L 325.104 351.03 L 351.084 357.805 A 44.8 44.8 0 0 1 353.847 356.661 Z M 369.6 398.6 A 0 0 0 0 0 369.6 398.6 A 0 0 0 0 0 369.6 398.6"
                className=""
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
