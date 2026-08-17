"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Link from "next/link";
import "swiper/css/pagination";
import "swiper/css";
import Image from "next/image";
import { siteConfig } from "@/config/site";

const HeroCarousal = () => {
  return (
    <Swiper
      spaceBetween={30}
      centeredSlides={true}
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      pagination={{
        clickable: true,
      }}
      modules={[Autoplay, Pagination]}
      className="hero-carousel"
    >
      <SwiperSlide>
        <div className="flex items-center min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] pt-6 sm:pt-0 flex-col-reverse sm:flex-row">
          <div className="flex-shrink-0 max-w-[394px] py-10 sm:py-15 lg:py-24.5 pl-4 sm:pl-7.5 lg:pl-12.5">
            <span className="inline-flex items-center rounded-xl border-2 border-[var(--brutal-border-color)] bg-[var(--brutal-yellow)] px-3 py-1.5 mb-5 text-sm font-black text-[var(--brutal-black)] uppercase tracking-tight">
              Welcome to {siteConfig.brand.name}
            </span>

            <div className="flex items-center gap-4 mb-7.5 sm:mb-10">
              <span className="block font-black text-heading-3 sm:text-heading-1 text-[var(--brutal-primary)]">
                METRO
              </span>
              <span className="block text-[var(--brutal-black)] text-sm sm:text-custom-1 sm:leading-[24px] font-black">
                HUB
                <br />
                STORE
              </span>
            </div>

            <h1 className="font-black text-[var(--brutal-black)] text-xl sm:text-3xl mb-3">
              Electronics, Stationery, Books & Garments
            </h1>

            <p className="text-[var(--brutal-black)]/80 font-medium">
              {siteConfig.brand.name} brings gadgets, study supplies, books, and fashion to your door—honest prices, fast delivery across India, and quality you can trust.
            </p>

            <Link
              href="/shop"
              className="inline-flex font-black text-[var(--brutal-black)] text-custom-sm rounded-xl bg-[var(--brutal-yellow)] border-2 border-[var(--brutal-border-color)] py-3 px-9 mt-10 brutal-btn"
            >
              GO TO SHOP
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-center sm:justify-end w-full min-h-[260px] sm:min-h-0 pr-4 sm:pr-7.5 lg:pr-12.5 py-4 sm:py-0">
            <div className="relative w-full max-w-[380px] lg:max-w-[480px] h-[260px] sm:h-auto sm:aspect-square">
              <Image
                src="/images/HomePageImages/1.webp"
                alt={`${siteConfig.brand.name} products`}
                fill
                className="object-contain object-center"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 480px"
                priority
              />
            </div>
          </div>
        </div>
      </SwiperSlide>
      <SwiperSlide>
        <div className="flex items-center min-h-[320px] sm:min-h-[380px] lg:min-h-[420px] pt-6 sm:pt-0 flex-col-reverse sm:flex-row">
          <div className="flex-shrink-0 max-w-[394px] py-10 sm:py-15 lg:py-26 pl-4 sm:pl-7.5 lg:pl-12.5">
            <span className="inline-flex items-center rounded-xl border-2 border-[var(--brutal-border-color)] bg-[var(--brutal-primary)] px-3 py-1.5 mb-5 text-sm font-black text-[var(--brutal-black)] uppercase tracking-tight">
              Shop {siteConfig.brand.name}
            </span>

            <div className="flex items-center gap-4 mb-7.5 sm:mb-10">
              <span className="block font-black text-heading-3 sm:text-heading-1 text-[var(--brutal-yellow)]">
                30%
              </span>
              <span className="block text-[var(--brutal-black)] text-sm sm:text-custom-1 sm:leading-[24px] font-black">
                SALE
                <br />
                OFF
              </span>
            </div>

            <h1 className="font-black text-[var(--brutal-black)] text-xl sm:text-3xl mb-3">
              Electronics, Books, Stationery & More
            </h1>

            <p className="text-[var(--brutal-black)]/80 font-medium">
              Keep shopping hassle-free with {siteConfig.brand.name}. Quality products at honest prices, delivered with care across India.
            </p>

            <Link
              href="/shop"
              className="inline-flex font-black text-[var(--brutal-black)] rounded-xl bg-[var(--brutal-primary)] border-2 border-[var(--brutal-border-color)] py-3 px-9 mt-10 brutal-btn"
            >
              GO TO SHOP
            </Link>
          </div>

          <div className="flex-1 flex items-center justify-center sm:justify-end w-full min-h-[260px] sm:min-h-0 pr-4 sm:pr-7.5 lg:pr-12.5 py-4 sm:py-0">
            <div className="relative w-full max-w-[380px] lg:max-w-[480px] h-[260px] sm:h-auto sm:aspect-square">
              <Image
                src="/images/HomePageImages/2.webp"
                alt={`${siteConfig.brand.name} sale collection`}
                fill
                className="object-contain object-center"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 480px"
              />
            </div>
          </div>
        </div>
      </SwiperSlide>
    </Swiper>
  );
};

export default HeroCarousal;
