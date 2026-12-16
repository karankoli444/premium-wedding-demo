
import { motion } from "framer-motion";

function Welcome() {
  return (
    <section className="relative overflow-hidden bg-[#FFF9F0] px-6 py-24 text-center text-[#33291F]">

      {/* Decorative Top Text */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="mb-5 text-sm uppercase tracking-[5px] text-[#C5A05A]"
      >
        A Celebration Of Love
      </motion.p>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="font-serif text-4xl leading-relaxed text-[#33291F] md:text-6xl"
      >
        शुभविवाह सोहळा
      </motion.h2>

      {/* Decorative Divider */}
      <div className="mx-auto my-8 flex items-center justify-center gap-4">
        <div className="h-px w-16 bg-[#C5A05A]" />
        <span className="text-2xl text-[#C5A05A]">✦</span>
        <div className="h-px w-16 bg-[#C5A05A]" />
      </div>

      {/* Invitation Message */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="mx-auto max-w-2xl"
      >
        <p className="text-lg leading-9 text-[#6B6258] md:text-xl">
          सस्नेह निमंत्रण!
          <br />
          आमच्या कुटुंबातील आनंदाचा आणि प्रेमाचा
          <br />
          सुंदर क्षण आपण सर्वांनी उपस्थित राहून
          <br />
          अधिक खास करावा, हीच मनापासून इच्छा.
        </p>

        <p className="mt-8 font-serif text-2xl text-[#C5A05A]">
          Aarav & Ananya
        </p>

        <p className="mt-3 text-sm tracking-[3px] text-[#6B6258]">
          15 FEBRUARY 2027
        </p>
      </motion.div>

    </section>
  );
}

export default Welcome;
