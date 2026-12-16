
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const images = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920",
  "https://images.unsplash.com/photo-1532712938310-34cb3982ef74?w=1920",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1920",
];

// Wedding Date: 15 February 2027
const weddingDate = new Date("2027-02-15T19:00:00+05:30").getTime();

function getCountdown() {
  const difference = weddingDate - Date.now();

  if (difference <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      completed: true,
    };
  }

  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
    completed: false,
  };
}

function Hero() {
  const [currentImage, setCurrentImage] = useState(0);
  const [countdown, setCountdown] = useState(getCountdown);

  // Background Image Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Live Countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown(getCountdown());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeUnits = [
    { label: "DAYS", value: countdown.days },
    { label: "HOURS", value: countdown.hours },
    { label: "MINUTES", value: countdown.minutes },
    { label: "SECONDS", value: countdown.seconds },
  ];

  return (
    <section
      id="home"
      className="relative h-screen min-h-[650px] w-full overflow-hidden"
    >
      {/* Background Image Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img
            src={images[currentImage]}
            alt="Wedding Background"
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Warm Dark Overlay */}
      <div className="absolute inset-0 bg-[#24180F]/50" />

      {/* Hero Content */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-5 text-xs uppercase tracking-[5px] text-[#F0D9A5] md:text-sm"
        >
          Together With Their Families
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="font-serif text-5xl leading-tight text-[#FFF9F0] md:text-8xl"
        >
          Aarav
          <span className="mx-3 text-[#E2BD76]">&</span>
          Ananya
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="mt-6 text-base tracking-[4px] text-[#FFF9F0] md:text-2xl"
        >
          ARE GETTING MARRIED
        </motion.p>

        <div className="my-8 h-px w-32 bg-[#E2BD76]" />

        <p className="text-sm tracking-[3px] text-[#FFF9F0] md:text-base">
          15 FEBRUARY 2027
        </p>

        {/* Dynamic Countdown */}
        <div className="mt-8 w-full max-w-md">
          <p className="mb-5 text-xs uppercase tracking-[3px] text-[#F0D9A5] sm:tracking-[4px]">
            Counting Down To Forever
          </p>

          {countdown.completed ? (
            <h2 className="font-serif text-3xl text-[#FFF9F0] md:text-5xl">
              Happily Ever After ❤️
            </h2>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-4">
              {timeUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="rounded-lg border border-[#E2BD76]/50 bg-[#24180F]/30 px-1 py-3 backdrop-blur-sm sm:py-4"
                >
                  <motion.p
                    key={unit.value}
                    initial={{ opacity: 0.5, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="font-serif text-2xl text-[#FFF9F0] sm:text-3xl md:text-4xl"
                  >
                    {String(unit.value).padStart(2, "0")}
                  </motion.p>

                  <p className="mt-2 text-[8px] tracking-widest text-[#F0D9A5] sm:text-[10px]">
                    {unit.label}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-8"
        >
          <ChevronDown size={30} className="text-[#E2BD76]" />
        </motion.div>

      </div>
    </section>
  );
}

export default Hero;
