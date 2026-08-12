import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import bgLeaves from "../assets/bg-leaves.webp";
import fgLeaves from "../assets/fg-leaves.webp";
import character from "../assets/char.png";

// Note: ScrollTrigger is registered once in main.jsx

const Hero = () => {
    const heroRef = useRef(null);

    const bgRef = useRef(null);
    const characterRef = useRef(null);
    const textRef = useRef(null);
    const fgRef = useRef(null);

    const bgScrollRef = useRef(null);
    const characterScrollRef = useRef(null);
    const textScrollRef = useRef(null);
    const fgScrollRef = useRef(null);

    useEffect(() => {
        const hero = heroRef.current;

        if (!hero) return;

        const ctx = gsap.context(() => {

            const handleMouseMove = (event) => {
                const rect = hero.getBoundingClientRect();

                const x =
                    (event.clientX - rect.left) / rect.width - 0.5;

                const y =
                    (event.clientY - rect.top) / rect.height - 0.5;

                gsap.to(bgRef.current, {
                    x: x * 18,
                    y: y * 32,
                    rotation: x * 0.8,
                    duration: 1.5,
                    ease: "power3.out",
                    overwrite: true,
                });

                gsap.to(characterRef.current, {
                    x: x * 35,
                    y: y * 20,
                    rotation: x * 1.8,
                    duration: 1.2,
                    ease: "power3.out",
                    overwrite: true,
                });

                gsap.to(textRef.current, {
                    x: x * -15,
                    y: y * -35,
                    duration: 0.9,
                    ease: "power3.out",
                    overwrite: true,
                });

                gsap.to(fgRef.current, {
                    x: x * -65,
                    y: y * -80,
                    rotation: x * 3,
                    duration: 0.9,
                    ease: "power3.out",
                    overwrite: true,
                });
            };

            hero.addEventListener("mousemove", handleMouseMove);

            gsap.to(bgScrollRef.current, {
                y: 400,
                scale: 1,
                ease: "none",

                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            gsap.to(characterScrollRef.current, {
                y: 480,
                ease: "none",

                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            gsap.to(textScrollRef.current, {
                y: -450,
                ease: "none",

                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                },
            });

            gsap.to(fgScrollRef.current, {
                y: -380,
                ease: "none",

                scrollTrigger: {
                    trigger: hero,
                    start: "top top",
                    end: "bottom top",
                    scrub: 0.8,
                },
            });

            return () => {
                hero.removeEventListener(
                    "mousemove",
                    handleMouseMove
                );
            };
        }, heroRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="hero" ref={heroRef} className="relative h-screen w-screen overflow-hidden bg-[#f5edda] border-b-2 border-[#CAAB67]">
            <div ref={bgRef} className="pointer-events-none absolute inset-[-6%] h-[106%] w-[106%] max-w-none">
                <div ref={bgScrollRef} className="h-full w-full">
                    <img
                        src={bgLeaves}
                        alt=""
                        draggable="false"
                        className="h-full w-full object-cover select-none"
                    />
                </div>
            </div>

            <div className="absolute left-1/2 top-1/2 z-10 h-[85vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 bg-[#5288c5]">
                <div ref={textRef} className="relative h-full w-full">
                    <div ref={textScrollRef} className="relative h-full w-full">
                        <div className="absolute left-0 top-0 p-4 sm:top-auto sm:bottom-0 sm:p-8 md:p-16 [text-shadow:0_14px_20px_rgba(0,0,0,0.4)]">
                            <h1 className="font-hamiba text-[16vw] leading-none md:text-[8vh]">
                                Hi
                                <br />
                                I'm Bismay
                            </h1>

                            <h2 className="mt-8 mb-4 font-instrument text-2xl">
                                Full Stack Developer | UI/UX Designer
                            </h2>

                            <h3 className="font-space-mono text-xl">
                                bismaysundarmahanta@gmail.com
                            </h3>

                            <a
                                href="https://github.com/Bismay-exe"
                                target="_blank"
                                rel="noreferrer"
                                className="font-space-mono text-xl"
                            >
                                github.com/Bismay-exe
                            </a>
                        </div>

                        <div className="absolute top-0 right-0 hidden flex-col items-center justify-center gap-20 md:flex [text-shadow:0_14px_40px_rgba(0,0,0,0.4)]">
                            <h1 className="font-hamiba text-[18vh] leading-none tracking-[-12.5vh] [writing-mode:vertical-lr] [text-orientation:upright]">
                                BSM
                            </h1>
                            <div className="h-[18vh] w-2 bg-white" />
                        </div>
                    </div>
                </div>
            </div>

            <div className="pointer-events-none absolute -bottom-2 left-1/2 z-20 h-screen w-screen -translate-x-1/2">
                <div ref={characterRef} className="absolute inset-0">
                    <div ref={characterScrollRef} className="flex h-full w-full items-end justify-end">
                        <img
                            src={character}
                            alt=""
                            draggable="false"
                            className="h-full w-full max-w-none select-none object-contain object-bottom"
                        />
                    </div>
                </div>
            </div>

            <div ref={fgRef} className="pointer-events-none absolute inset-[-10%] z-30 h-[112%] w-[112%] max-w-none">
                <div ref={fgScrollRef} className="h-full w-full">
                    <img
                        src={fgLeaves}
                        alt=""
                        draggable="false"
                        className="h-full w-full object-cover select-none"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;