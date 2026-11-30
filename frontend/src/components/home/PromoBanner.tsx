
"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import type {
  TouchEvent,
  TransitionEvent,
} from "react";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const banners = [
  {
    label: "DEALZZ EXCLUSIVE",
    title: "BIG DEALS.",
    subtitle: "BETTER PRICES.",
    description:
      "Discover trending products and compare prices across stores.",
    image: "/banners/banner-1.jpg",
  },
  {
    label: "NEW ARRIVALS",
    title: "FRESH PICKS.",
    subtitle: "NEW STYLE.",
    description:
      "Explore the latest products and trending collections.",
    image: "/banners/banner-2.jpg",
  },
  {
    label: "LIMITED TIME OFFER",
    title: "SAVE MORE.",
    subtitle: "SHOP SMARTER.",
    description:
      "Find amazing discounts on products you love.",
    image: "/banners/banner-3.jpg",
  },
  {
    label: "TECH DEALS",
    title: "UPGRADE NOW.",
    subtitle: "SPEND LESS.",
    description:
      "Discover exciting deals on gadgets and electronics.",
    image: "/banners/banner-4.jpg",
  },
];

const slides = [
  banners[banners.length - 1],
  ...banners,
  banners[0],
];

export default function PromoBanner() {
  const [current, setCurrent] = useState(1);
  const [animate, setAnimate] = useState(true);

  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const isResetting = useRef(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(
    null
  );

  // Preload banner images
  useEffect(() => {
    banners.forEach((banner) => {
      const image = new Image();
      image.src = banner.image;
    });
  }, []);

  // Next slide
  const nextSlide = useCallback(() => {
    if (isResetting.current) return;

    setAnimate(true);
    setCurrent((prev) => prev + 1);
  }, []);

  // Previous slide
  const prevSlide = useCallback(() => {
    if (isResetting.current) return;

    setAnimate(true);
    setCurrent((prev) => prev - 1);
  }, []);

  // Autoplay: pause when browser tab is hidden
  useEffect(() => {
    const stopAutoplay = () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };

    const startAutoplay = () => {
      stopAutoplay();

      if (document.hidden) return;

      intervalRef.current = setInterval(() => {
        nextSlide();
      }, 3500);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    };

    startAutoplay();

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    return () => {
      stopAutoplay();

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }, [nextSlide]);

  // Infinite carousel reset
  const handleTransitionEnd = (
    event: TransitionEvent<HTMLDivElement>
  ) => {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    if (
      current === banners.length + 1 ||
      current === 0
    ) {
      isResetting.current = true;
      setAnimate(false);

      setCurrent(
        current === banners.length + 1
          ? 1
          : banners.length
      );

      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setAnimate(true);
          isResetting.current = false;
        });
      });
    }
  };

  // Mobile swipe
  const handleTouchStart = (
    e: TouchEvent<HTMLDivElement>
  ) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (
    e: TouchEvent<HTMLDivElement>
  ) => {
    const differenceX =
      touchStartX.current - e.changedTouches[0].clientX;

    const differenceY =
      touchStartY.current - e.changedTouches[0].clientY;

    if (
      Math.abs(differenceX) > 50 &&
      Math.abs(differenceX) > Math.abs(differenceY)
    ) {
      if (differenceX > 0) {
        nextSlide();
      } else {
        prevSlide();
      }
    }
  };

  // Go to selected slide
  const goToSlide = (index: number) => {
    if (isResetting.current) return;

    setAnimate(true);
    setCurrent(index + 1);
  };

  const activeIndex =
    (current - 1 + banners.length) % banners.length;

  return (
    <section className="mx-auto w-full max-w-[1700px] px-5 pt-5 lg:px-10">
      <div
        className="group relative w-full overflow-hidden rounded-xl bg-[#151D18]"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Infinite Slider */}
        <div
          className={`flex ${animate
              ? "transition-transform duration-700 ease-in-out"
              : ""
            }`}
          style={{
            transform: `translateX(-${current * 100}%)`,
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((banner, index) => (
            <div
              key={index}
              className="relative flex min-h-[180px] w-full flex-none items-center overflow-hidden rounded-xl bg-[#151D18] bg-cover bg-center sm:min-h-[175px] lg:min-h-[190px]"
              style={{
                backgroundImage: `linear-gradient(90deg, rgba(5,10,8,0.35), rgba(5,10,8,0.94)), url("${banner.image}")`,
                backgroundPosition: "center",
              }}
            >
              {/* Banner Content */}
              <div className="relative z-10 w-full max-w-xl px-5 py-6 sm:px-8 md:ml-auto md:px-10 lg:py-5">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-[#A5E65A] sm:text-[10px] sm:tracking-[0.2em]">
                  {banner.label}
                </p>

                <h1 className="text-[22px] font-black uppercase leading-[1.12] text-white sm:text-3xl lg:text-4xl">
                  {banner.title}
                  <br />
                  {banner.subtitle}
                </h1>

                <p className="mt-2 max-w-[290px] text-[11px] leading-relaxed text-gray-300 sm:max-w-none sm:text-sm">
                  {banner.description}
                </p>

                <Link
                  href="/deals"
                  className="mt-3 inline-flex items-center rounded-full bg-[#A5E65A] px-4 py-2 text-[11px] font-bold text-black transition hover:bg-white sm:px-5 sm:text-xs"
                >
                  Explore Deals →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Previous Button */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous banner"
          className="absolute left-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-[#A5E65A] hover:text-black sm:left-3 sm:h-10 sm:w-10"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Next Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next banner"
          className="absolute right-2 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur transition hover:bg-[#A5E65A] hover:text-black sm:right-3 sm:h-10 sm:w-10"
        >
          <ChevronRight size={20} />
        </button>

        {/* Indicators */}
        <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
          {banners.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => goToSlide(index)}
              aria-label={`Go to banner ${index + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${activeIndex === index
                  ? "w-6 bg-[#A5E65A]"
                  : "w-1.5 bg-white/60 hover:bg-white"
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
