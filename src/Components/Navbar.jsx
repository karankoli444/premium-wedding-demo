
// import { useState } from "react";
// import { Menu, X } from "lucide-react";

// const navLinks = [
//   { name: "Home", href: "#home" },
//   { name: "Couple", href: "#couple" },
//   { name: "Events", href: "#events" },
//   { name: "Gallery", href: "#gallery" },
//   { name: "Venue", href: "#venue" },
// ];

// function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="absolute top-0 left-0 z-50 w-full border-b border-white/15 bg-[#010736]/80 backdrop-blur-md">

//       <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

//         {/* Logo */}
//         <a href="#home" className="font-serif text-2xl text-[#D4AF37]">
//           A <span className="text-white">&</span> A
//         </a>

//         {/* Desktop Navigation */}
//         <div className="hidden items-center gap-9 md:flex">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.href}
//               className="text-sm tracking-wide text-white/80 transition hover:text-[#D4AF37]"
//             >
//               {link.name}
//             </a>
//           ))}
//         </div>

//         {/* Invitation Button */}
//         <a
//           href="#events"
//           className="hidden border border-[#D4AF37] px-5 py-2.5 text-xs tracking-widest text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#010736] md:block"
//         >
//           INVITATION
//         </a>

//         {/* Mobile Menu Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="text-[#D4AF37] md:hidden"
//           aria-label="Toggle navigation menu"
//         >
//           {isOpen ? <X size={27} /> : <Menu size={27} />}
//         </button>

//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <div className="border-t border-white/10 bg-[#010736] px-6 py-6 md:hidden">
//           {navLinks.map((link) => (
//             <a
//               key={link.name}
//               href={link.href}
//               onClick={() => setIsOpen(false)}
//               className="block border-b border-white/10 py-4 text-sm tracking-widest text-white/80 hover:text-[#D4AF37]"
//             >
//               {link.name}
//             </a>
//           ))}
//         </div>
//       )}

//     </nav>
//   );
// }

// export default Navbar;


import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Couple", href: "#couple" },
  { name: "Events", href: "#events" },
  { name: "Gallery", href: "#gallery" },
  { name: "Venue", href: "#venue" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="absolute top-0 left-0 z-50 w-full border-b border-[#C5A05A]/30 bg-[#FFF9F0]/90 backdrop-blur-md">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <a href="#home" className="font-serif text-2xl text-[#C5A05A]">
          A <span className="text-[#33291F]">&</span> A
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm tracking-wide text-[#6B6258] transition hover:text-[#C5A05A]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Invitation Button */}
        <a
          href="#events"
          className="hidden border border-[#C5A05A] px-5 py-2.5 text-xs tracking-widest text-[#A78240] transition hover:bg-[#C5A05A] hover:text-white md:block"
        >
          INVITATION
        </a>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-[#C5A05A] md:hidden"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="border-t border-[#C5A05A]/20 bg-[#FFF9F0] px-6 py-6 md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block border-b border-[#C5A05A]/20 py-4 text-sm tracking-widest text-[#6B6258] transition hover:text-[#C5A05A]"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

    </nav>
  );
}

export default Navbar;
