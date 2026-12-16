

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

const photos = [
  {
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
    title: "The Wedding Story",
  },
  {
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85",
    title: "Beautiful Moments",
  },
  {
    image: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85",
    title: "Together Forever",
  },
  {
    image: "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85",
    title: "Wedding Celebration",
  },
  {
    image: "https://images.unsplash.com/photo-1519225421980-888cb4a1e8c8?auto=format&fit=crop&w=900&q=85",
    title: "Special Memories",
  },
  {
    image: "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=900&q=85",
    title: "Our Happiness",
  },
];

function Gallery() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <section
      id="gallery"
      className="bg-[#FFF9F0] px-5 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col items-center text-center"
        >
          <p className="mb-3 text-xs tracking-[5px] text-[#C5A05A]">
            CAPTURED MOMENTS
          </p>

          <h2 className="font-serif text-3xl text-[#33291F] md:text-5xl">
            आठवणींचे सुंदर क्षण
          </h2>

          <div className="mt-5 h-px w-20 bg-[#C5A05A]" />

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#6B6258]">
            काही क्षण शब्दांत व्यक्त करता येत नाहीत,
            ते फक्त मनात आणि आठवणींमध्ये जपले जातात.
          </p>
        </motion.div>

        {/* Editorial Gallery */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:auto-rows-[170px] md:gap-5">

          {photos.map((photo, index) => {
            const layout =
              index === 0
                ? "col-span-2 row-span-2"
                : index === 1
                ? "col-span-2"
                : "col-span-1";

            const height =
              index === 0
                ? "h-[340px] md:h-full"
                : "h-44 md:h-full";

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                }}
                onClick={() => setSelectedPhoto(photo)}
                className={`group relative cursor-pointer overflow-hidden rounded-lg border border-[#C5A05A]/25 ${layout}`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className={`${height} w-full object-cover transition-transform duration-700 group-hover:scale-110`}
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-[#24180F]/75 via-transparent to-transparent p-4 opacity-100 transition duration-500 md:opacity-0 md:group-hover:opacity-100">
                  <span className="text-sm tracking-wide text-white">
                    {photo.title}
                  </span>

                  <ArrowUpRight
                    size={20}
                    className="text-[#E2BD76]"
                  />
                </div>
              </motion.div>
            );
          })}

        </div>

        {/* Fullscreen Preview */}
        <AnimatePresence>
          {selectedPhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPhoto(null)}
              className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
            >
              <button
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close image preview"
                className="absolute right-5 top-5 rounded-full bg-white/10 p-3 text-white transition hover:bg-white/20"
              >
                <X size={25} />
              </button>

              <motion.img
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
                onClick={(e) => e.stopPropagation()}
                className="max-h-[85vh] max-w-full rounded-lg object-contain"
              />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

export default Gallery;
