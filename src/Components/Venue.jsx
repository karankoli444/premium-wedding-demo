
import { motion } from "framer-motion";
import { MapPin, CalendarDays, Clock, Navigation } from "lucide-react";

function Venue() {
  return (
    <section
      id="venue"
      className="bg-[#F3E9D8] px-5 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-xs tracking-[5px] text-[#C5A05A]">
            WEDDING DESTINATION
          </p>

          <h2 className="font-serif text-3xl text-[#33291F] md:text-5xl">
            शुभविवाहाचे स्थळ
          </h2>

          <p className="mt-4 text-sm text-[#6B6258]">
            आपल्या उपस्थितीने आमचा आनंद द्विगुणित करा.
          </p>
        </motion.div>

        {/* Venue Card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid overflow-hidden rounded-xl border border-[#C5A05A]/40 bg-[#FFF9F0] md:grid-cols-2"
        >

          {/* Venue Image */}
          <div className="relative min-h-[280px] md:min-h-[430px]">
            <img
              src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85"
              alt="Wedding Venue"
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#24180F]/40 to-transparent" />
          </div>

          {/* Venue Details */}
          <div className="flex flex-col justify-center p-7 md:p-12">

            <p className="mb-3 text-xs tracking-[4px] text-[#A78240]">
              YOU ARE INVITED
            </p>

            <h3 className="font-serif text-3xl text-[#33291F] md:text-4xl">
              Royal Palace
            </h3>

            <div className="my-6 h-px w-20 bg-[#C5A05A]" />

            {/* Location */}
            <div className="mb-5 flex items-start gap-4">
              <MapPin className="mt-1 shrink-0 text-[#C5A05A]" size={22} />

              <div>
                <h4 className="font-semibold text-[#33291F]">
                  Wedding Venue
                </h4>
                <p className="mt-1 text-sm leading-6 text-[#6B6258]">
                  Royal Palace, Dhule, Maharashtra
                </p>
              </div>
            </div>

            {/* Date */}
            <div className="mb-5 flex items-start gap-4">
              <CalendarDays className="mt-1 shrink-0 text-[#C5A05A]" size={22} />

              <div>
                <h4 className="font-semibold text-[#33291F]">
                  Wedding Date
                </h4>
                <p className="mt-1 text-sm text-[#6B6258]">
                  15 February 2027
                </p>
              </div>
            </div>

            {/* Time */}
            <div className="mb-8 flex items-start gap-4">
              <Clock className="mt-1 shrink-0 text-[#C5A05A]" size={22} />

              <div>
                <h4 className="font-semibold text-[#33291F]">
                  Wedding Time
                </h4>
                <p className="mt-1 text-sm text-[#6B6258]">
                  12:30 PM
                </p>
              </div>
            </div>

            {/* Google Maps Button */}
            <a
              href="https://www.google.com/maps/search/?api=1&query=Royal+Palace+Dhule+Maharashtra"
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-fit items-center gap-3 rounded-md bg-[#C5A05A] px-6 py-3 text-sm tracking-wide text-white transition hover:bg-[#A78240]"
            >
              <Navigation size={18} />
              Get Directions
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Venue;
