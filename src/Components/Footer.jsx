
import {
  Heart,
  MessageCircle,
  Share2,
  MapPin,
  ArrowUp,
} from "lucide-react";

function Footer() {
  const websiteUrl = window.location.href;

  const shareText =
    "आपणास आमच्या शुभविवाह सोहळ्यास आग्रहाचे निमंत्रण! ❤️";

  // WhatsApp Share
  const handleWhatsAppShare = () => {
    const url = `https://wa.me/?text=${encodeURIComponent(
      shareText + " " + websiteUrl
    )}`;

    window.open(url, "_blank", "noopener,noreferrer");
  };

  // Social / Native Share
  const handleSocialShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Wedding Invitation",
          text: shareText,
          url: websiteUrl,
        });
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error("Sharing failed:", error);
        }
      }
    } else {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          websiteUrl
        )}`,
        "_blank",
        "noopener,noreferrer"
      );
    }
  };

  // Scroll to Top
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative overflow-hidden bg-[#FFF9F0] px-4 sm:px-6 pt-12 md:pt-16 text-[#33291F]">

      <div className="mx-auto max-w-6xl">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-9 border-b border-[#C5A05A]/40 pb-9 md:grid-cols-3 md:gap-8 md:pb-12">

          {/* Couple Details */}
          <div className="text-center md:text-left">

            <p className="mb-3 text-[10px] sm:text-xs tracking-[4px] text-[#A78240]">
              THE WEDDING OF
            </p>

            <h2 className="font-serif text-2xl sm:text-3xl text-[#A78240]">
              Aarav & Ananya
            </h2>

            <div className="my-4 flex items-center justify-center gap-3 md:justify-start">
              <span className="h-px w-9 bg-[#C5A05A]" />
              <Heart size={15} className="text-[#C5A05A]" />
              <span className="h-px w-9 bg-[#C5A05A]" />
            </div>

            <p className="mx-auto max-w-xs text-sm leading-6 text-[#6B6258] md:mx-0">
              दोन मनांचा, दोन कुटुंबांचा आणि
              प्रेमाच्या नव्या प्रवासाचा सुंदर सोहळा.
            </p>

          </div>

          {/* Quick Links */}
          <div className="text-center">

            <h3 className="mb-4 font-serif text-lg sm:text-xl text-[#33291F]">
              Quick Links
            </h3>

            <div className="mx-auto grid max-w-[260px] grid-cols-2 gap-x-5 gap-y-3 text-sm text-[#6B6258] sm:flex sm:max-w-none sm:flex-wrap sm:justify-center sm:gap-x-5 sm:gap-y-3">

              <a href="#home" className="transition hover:text-[#A78240]">
                Home
              </a>

              <a href="#couple" className="transition hover:text-[#A78240]">
                Couple
              </a>

              <a href="#events" className="transition hover:text-[#A78240]">
                Events
              </a>

              <a href="#gallery" className="transition hover:text-[#A78240]">
                Gallery
              </a>

              <a href="#venue" className="transition hover:text-[#A78240]">
                Venue
              </a>

            </div>

          </div>

          {/* Share Invitation */}
          <div className="text-center md:text-right">

            <h3 className="mb-3 font-serif text-lg sm:text-xl text-[#33291F]">
              Share Our Happiness
            </h3>

            <p className="mx-auto mb-5 max-w-xs text-sm leading-6 text-[#6B6258] md:ml-auto md:mr-0">
              आमच्या आनंदाच्या क्षणात सहभागी व्हा
              आणि हे आमंत्रण आपल्या प्रियजनांसोबत शेअर करा.
            </p>

            {/* Share Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 md:justify-end">

              <button
                type="button"
                onClick={handleWhatsAppShare}
                aria-label="Share on WhatsApp"
                className="flex items-center gap-2 rounded-md bg-[#C5A05A] px-3 sm:px-4 py-3 text-xs sm:text-sm font-medium text-white transition hover:bg-[#A78240]"
              >
                <MessageCircle size={17} />
                WhatsApp
              </button>

              <button
                type="button"
                onClick={handleSocialShare}
                aria-label="Share wedding invitation"
                className="flex items-center gap-2 rounded-md border border-[#C5A05A] px-4 py-3 text-xs sm:text-sm text-[#A78240] transition hover:bg-[#C5A05A] hover:text-white"
              >
                <Share2 size={17} />
                Share
              </button>

            </div>

            {/* Social Links */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 text-sm md:justify-end">

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="font-medium text-[#6B6258] transition hover:text-[#A78240]"
              >
                ◎ Instagram
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[#6B6258] transition hover:text-[#A78240]"
              >
                Facebook
              </a>

              <button
                type="button"
                onClick={handleWhatsAppShare}
                aria-label="WhatsApp"
                className="text-[#6B6258] transition hover:text-[#A78240]"
              >
                <MessageCircle size={19} />
              </button>

            </div>

          </div>

        </div>

        {/* Wedding Date */}
        <div className="py-6 sm:py-8 text-center">

          <MapPin
            size={17}
            className="mx-auto mb-2 text-[#C5A05A]"
          />

          <p className="text-xs sm:text-sm tracking-widest text-[#6B6258]">
            ROYAL PALACE, DHULE
          </p>

          <p className="mt-2 text-[10px] sm:text-xs tracking-[3px] text-[#A78240]">
            15 FEBRUARY 2027
          </p>

        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#C5A05A]/40 py-5 text-center md:flex-row md:gap-4">

          <p className="text-[11px] sm:text-xs text-[#6B6258]">
            © 2027 Aarav & Ananya. All Rights Reserved.
          </p>

          <p className="flex items-center gap-1 text-[11px] sm:text-xs text-[#6B6258]">
            Made with
            <Heart
              size={13}
              className="fill-[#C5A05A] text-[#C5A05A]"
            />
            for a beautiful beginning
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-[#A78240] transition hover:text-[#33291F]"
          >
            Back to Top
            <ArrowUp size={16} />
          </button>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
;
