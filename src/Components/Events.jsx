

import { motion } from "framer-motion";

const events = [
  {
    title: "मेहंदी समारंभ",
    subtitle: "Mehendi Ceremony",
    date: "13 February 2027",
    time: "07:00 PM",
    venue: "Royal Palace, Dhule",
    image:
      "https://images.pexels.com/photos/32029488/pexels-photo-32029488.jpeg",
    description: "मेहंदीच्या रंगात रंगू दे आनंदाचे क्षण...",
  },
  {
    title: "साखरपुडा",
    subtitle: "Engagement Ceremony",
    date: "14 February 2027",
    time: "03:00 PM",
    venue: "Royal Palace, Dhule",
    image:
      "https://images.pexels.com/photos/40995113/pexels-photo-40995113.jpeg",
    description: "नव्या नात्याची सुंदर सुरुवात...",
  },
  {
    title: "हळदी समारंभ",
    subtitle: "Haldi Ceremony",
    date: "14 February 2027",
    time: "05:30 PM",
    venue: "Royal Palace, Dhule",
    image:
      "https://images.pexels.com/photos/25932038/pexels-photo-25932038.jpeg",
    description: "आनंद, उत्साह आणि हळदीचे रंग...",
  },
  {
    title: "शुभविवाह",
    subtitle: "Wedding Ceremony",
    date: "15 February 2027",
    time: "12:30 PM",
    venue: "Royal Palace, Dhule",
    image:
      "https://images.pexels.com/photos/27940585/pexels-photo-27940585.jpeg",
    description: "दोन जीवांचा पवित्र विवाहसोहळा...",
  },
];

function Events() {
  return (
    <section
      id="events"
      className="bg-[#FFF9F0] px-5 py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 text-xs tracking-[5px] text-[#C5A05A]">
            SAVE THE DATE
          </p>

          <h2 className="font-serif text-3xl text-[#33291F] md:text-5xl">
            लग्नाचे शुभ कार्यक्रम
          </h2>

          <div className="mx-auto mt-5 h-px w-24 bg-[#C5A05A]" />

          <p className="mt-5 text-sm text-[#6B6258] md:text-base">
            आपल्या उपस्थितीने आमचा आनंद द्विगुणित करा.
          </p>
        </motion.div>

        {/* Event Cards */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event, index) => (
            <motion.div
              key={event.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="group overflow-hidden border border-[#C5A05A]/40 bg-[#FDF5E9] text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#33291F]/10"
            >
              {/* Event Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={event.image}
                  alt={event.subtitle}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* Event Details */}
              <div className="p-5">
                <p className="text-xs tracking-[2px] text-[#C5A05A]">
                  {event.subtitle}
                </p>

                <h3 className="mt-3 font-serif text-2xl text-[#33291F]">
                  {event.title}
                </h3>

                <div className="mx-auto my-5 h-px w-16 bg-[#C5A05A]" />

                <p className="text-sm leading-6 text-[#6B6258]">
                  {event.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-[#C5A05A]/25 pt-5 text-sm text-[#51463B]">
                  <p>📅 {event.date}</p>
                  <p>🕒 {event.time}</p>
                  <p>📍 {event.venue}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Events;
