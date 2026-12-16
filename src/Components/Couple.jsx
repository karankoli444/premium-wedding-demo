
import { motion } from "framer-motion";

function Couple() {
  return (
    <section
      id="couple"
      className="relative overflow-hidden bg-[#F3E9D8] px-5 py-14 md:py-20"
    >
      {/* Decorative Circles */}
      <div className="absolute -left-20 top-10 h-64 w-64 rounded-full border border-[#C5A05A]/30" />
      <div className="absolute -right-20 bottom-10 h-64 w-64 rounded-full border border-[#C5A05A]/30" />

      <div className="relative mx-auto max-w-5xl text-center">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-3 text-sm tracking-[5px] text-[#C5A05A]">
            MADE FOR EACH OTHER
          </p>

          <h2 className="font-serif text-3xl text-[#33291F] md:text-5xl">
            आमची सुंदर जोडी
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-[#C5A05A]" />

          <p className="mt-5 text-sm text-[#6B6258] md:text-base">
            दोन मनं, एक स्वप्न आणि आयुष्यभराची साथ...
          </p>
        </motion.div>

        {/* Couple Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-10 max-w-md"
        >
          <div className="rounded-t-full border border-[#C5A05A] bg-[#FFF9F0] p-2 shadow-xl shadow-[#33291F]/10">
            <div className="overflow-hidden rounded-t-full">
              <img
                src="https://i.pinimg.com/736x/0c/78/38/0c7838750492a600b1eae23eb7cc4954.jpg"
                alt="Aarav and Ananya"
                className="h-[300px] w-full object-cover object-center md:h-[390px]"
              />
            </div>
          </div>

          {/* Names */}
          <div className="mt-7">
            <h3 className="font-serif text-3xl text-[#C5A05A] md:text-4xl">
              Aarav <span className="text-[#33291F]">&</span> Ananya
            </h3>

            <p className="mt-4 text-sm leading-7 text-[#6B6258]">
              प्रेमाच्या सुंदर प्रवासाला सुरुवात करत,
              तुमच्या आशीर्वादाची अपेक्षा...
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Couple;
