"use client";

import Image from "next/image";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

const banners = [
  {
    id: 1,
    image:
      "https://digitalhub.fifa.com/transform/3ee3244e-e422-4fc7-b5b7-eeb3d129b17d/Players-of-Brazil-pose-prior-to-the-South-American-FIFA-World-Cup-2026-Qualifier-match-against-Chile-on-September-04-2025?focuspoint=0.49,0.5&io=transform:fill,width:1024&quality=75",
    title: "FIFA World Cup 2026",
    subtitle: "",
  },
  {
    id: 2,
    image:
      "https://digitalhub.fifa.com/transform/ce9c596a-d25a-4e32-8305-ae87b52329b2/The-Brazil-players-pose-with-the-trophy-after-defeating-Sweden-in-the-1958-FIFA-World-Cup-final?&io=transform:fill,width:1024&quality=75",
    title: "Every Match. Every Goal.",
    subtitle: "Stay updated with live fixtures & standings.",
  },
  {
    id: 3,
    image:
      "https://digitalhub.fifa.com/transform/ebfd7ee6-e335-46a3-8c30-4ba459db050d/Croatia-v-Brazil-Quarter-Final-FIFA-World-Cup-Qatar-2022?&io=transform:fill,width:1024&quality=75",
    title: "Support Your Team",
    subtitle: "Follow every nation's journey.",
  },
];

export default function Banner() {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      loop
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      className="h-[250px] sm:h-[400px] lg:h-[600px]"
    >
      {banners.map((banner) => (
        <SwiperSlide key={banner.id}>
          <div className="relative h-full w-full">
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              priority
              className="object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-5">
              <h1 className="text-3xl md:text-5xl lg:text-7xl font-bold text-white">
                {banner.title}
              </h1>

              <p className="mt-4 max-w-2xl text-sm md:text-xl text-gray-200">
                {banner.subtitle}
              </p>

              <button className="mt-8 rounded-lg bg-green-500 px-8 py-3 font-semibold text-black transition hover:bg-green-400">
                Explore Now
              </button>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
