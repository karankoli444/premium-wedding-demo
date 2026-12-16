
import { motion } from "framer-motion";

function WeddingVideo() {
  return (
    <section className="w-full overflow-hidden bg-[#F3E9D8] px-4 py-16 sm:px-5 md:py-24">

      <div className="mx-auto w-full max-w-5xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 text-center md:mb-10"
        >
          <p className="mb-3 text-xs tracking-[4px] text-[#C5A05A] sm:text-sm">
            OUR WEDDING FILM
          </p>

          <h2 className="font-serif text-2xl text-[#33291F] sm:text-3xl md:text-5xl">
            प्रेमाच्या सुंदर आठवणी
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-[#C5A05A]" />

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#6B6258] md:text-base">
            दोन मनांचा सुंदर प्रवास आणि आयुष्यभर जपून ठेवाव्यात
            अशा काही खास आठवणी...
          </p>
        </motion.div>

        {/* Wedding Video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto w-full rounded-xl border border-[#C5A05A]/60 bg-[#FFF9F0] p-2 shadow-2xl shadow-[#33291F]/10"
        >

          {/* Responsive Video */}
          <div className="relative mx-auto aspect-video w-full overflow-hidden rounded-lg bg-black">

           
<iframe
  src="https://www.youtube.com/embed/XC4eBiy3Nqk"
  title="Wedding Film"
  className="absolute inset-0 h-full w-full border-0"
  referrerPolicy="strict-origin-when-cross-origin"
  loading="eager"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
  allowFullScreen
/>

          </div>

        </motion.div>

        {/* Bottom Text */}
        <p className="mt-5 text-center text-[10px] tracking-widest text-[#A78240] sm:text-xs">
          A BEAUTIFUL BEGINNING • FOREVER TOGETHER
        </p>

      </div>

    </section>
  );
}

export default WeddingVideo;

