const Footer = () => {
  return (
    <footer className="relative min-h-[75vh] overflow-hidden bg-[#f7f2e5] text-[#242424]">
      <div className="relative mx-auto flex min-h-[75vh] w-[90%] max-w-[1700px] flex-col justify-between py-10">
        

        <div className="flex items-start justify-between">
          <p className="font-instrument text-lg italic text-black/40">
            until next time.
          </p>

          <span className="font-instrument text-2xl text-[#5288c5]">
            07
          </span>
        </div>


        <div className="relative flex flex-1 items-center justify-center">

          <span className="pointer-events-none absolute right-[4%] top-[12%] rotate-12 font-hamiba text-[clamp(6rem,14vw,14rem)] leading-none text-[#5288c5]/10">
            終
          </span>


          <div className="relative z-10 text-center">
            <p className="mb-5 font-instrument text-xl italic text-[#5288c5] sm:text-2xl">
              got this far?
            </p>

            <h2 className="font-hamiba text-[clamp(5rem,16vw,17rem)] leading-[0.72] tracking-[-0.04em]">
              THANK YOU
            </h2>

            <p className="mt-8 font-instrument text-lg text-black/40 sm:text-xl">
              let's make something worth remembering.
            </p>
          </div>


          <a
            href="mailto:bismaysundarmahanta@gmail.com"
            className="group absolute left-[2%] top-[22%] rotate-[-7deg] transition-transform duration-500 hover:rotate-0"
          >
            <span className="block font-instrument text-base italic text-black/45 transition-colors duration-300 group-hover:text-[#5288c5] sm:text-lg">
              bismaysundarmahanta
              <br />
              @gmail.com
            </span>

            <span className="mt-2 block font-instrument text-2xl text-[#5288c5] transition-transform duration-500 group-hover:translate-x-2">
              ↗
            </span>
          </a>


          <a
            href="https://github.com/Bismay-exe"
            target="_blank"
            rel="noreferrer"
            className="group absolute bottom-[20%] left-[10%] rotate-[4deg] transition-transform duration-500 hover:-rotate-2"
          >
            <span className="font-instrument text-2xl transition-colors duration-300 group-hover:text-[#5288c5]">
              GitHub
            </span>

            <span className="ml-2 font-instrument text-lg italic text-black/30">
              ↗
            </span>
          </a>


          <a
            href="#"
            className="group absolute right-[7%] top-[30%] rotate-[5deg] transition-transform duration-500 hover:rotate-0"
          >
            <span className="font-instrument text-2xl transition-colors duration-300 group-hover:text-[#5288c5]">
              LinkedIn
            </span>

            <span className="ml-2 font-instrument text-lg italic text-black/30">
              ↗
            </span>
          </a>


          <div className="pointer-events-none absolute bottom-[5%] right-[18%] rotate-15 font-instrument text-[clamp(4rem,9vw,9rem)] leading-none text-[#5288c5]/70">
            ↗
          </div>


          <div className="absolute bottom-[8%] right-[2%] rotate-[-4deg]">
            <p className="font-instrument text-base italic text-black/30">
              made by
            </p>

            <p className="font-hamiba text-3xl text-[#242424]">
              Bismay
            </p>
          </div>
        </div>


        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <p className="font-instrument text-sm text-black/30">
            © 2026 Bismay Sundarmahanta
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group font-instrument text-lg italic text-black/40 transition-colors duration-300 hover:text-[#5288c5]"
          >
            back to the beginning
            <span className="ml-2 inline-block transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;