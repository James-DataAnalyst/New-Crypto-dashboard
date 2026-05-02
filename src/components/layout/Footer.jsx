export default function Footer() {
  return (
    <footer
      className="
        fixed lg:static bottom-0 left-0 right-0 z-40
        px-4 py-3
        bg-[#020617]/80 backdrop-blur-xl
        border-t border-white/[0.06]
      "
    >
      {/* Glow top line */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      {/* Container */}
      <div className="relative mx-auto max-w-[1700px]">
        <div
          className="
            flex flex-col md:flex-row items-center justify-between gap-3
            text-xs sm:text-sm text-white/50
          "
        >
          {/* LEFT */}
          <div className="flex items-center gap-2 text-center md:text-left">
            <span className="opacity-70">© {new Date().getFullYear()}</span>

            <span className="hidden sm:inline opacity-30">•</span>

            <span className="font-medium text-white/70">Crypto Dashboard</span>

            <span className="hidden sm:inline opacity-30">•</span>

            <span className="opacity-60 hidden sm:inline">
              All rights reserved
            </span>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <span className="opacity-50">Built by</span>

            <a
              href="https://www.jamesisaac.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                relative font-semibold text-cyan-300
                hover:text-cyan-200 transition
              "
            >
              James Isaac
              {/* underline glow */}
              <span className="absolute left-0 bottom-0 h-px w-0 bg-cyan-300 transition-all duration-300 group-hover:w-full" />
            </a>

            <span className="opacity-30 hidden sm:inline">•</span>

            <a
              href="https://www.jamesisaac.dev/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-white/40 hover:text-white/70
                transition text-xs sm:text-sm
              "
            >
              jamesisaac.dev
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
