export default function Footer() {
  return (
    <footer
      className="
      lg:relative
      fixed lg:static bottom-0 left-0 right-0 z-40
      px-4 py-4
      bg-[#020617]/90 backdrop-blur-xl
      border-t border-white/[0.06]
    "
    >
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white/50">
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Crypto Dashboard. All rights reserved.
        </p>

        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span>Built by</span>

          <a
            href="https://www.jamesisaac.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-300 hover:text-cyan-200 transition font-medium"
          >
            James Isaac
          </a>

          <span className="hidden sm:inline">•</span>

          <a
            href="https://www.jamesisaac.dev/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/40 hover:text-white/70 transition text-xs sm:text-sm"
          >
            jamesisaac.dev
          </a>
        </div>
      </div>
    </footer>
  );
}
