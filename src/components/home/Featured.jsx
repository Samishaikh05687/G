import React, { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);


const cars = [
  {
    name: "Toyota Sūpura",
    desc: "A high-performance supercar for speed lovers.",
    img: "/car1.jpg",
    hoverImg: "/car2.jpg",
  },
  {
    name: "Land Rover Defender",
    desc: "Perfect for advanced technical driving enthusiasts.",
    img: "/car4.jpg",
    hoverImg: "/car3.jpg",
  },
];

const Featured = () => {
  const [hovered, setHovered] = useState(null);
   const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  const imagesRef = useRef([]);

 useEffect(() => {
    if (sectionRef.current) {
      gsap.fromTo(
        sectionRef.current.children,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.3,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }
  }, []);

  useEffect(() => {
    cardsRef.current.forEach((card, idx) => {
      if (card) {
        card.addEventListener("mouseenter", () => {
          gsap.to(card, { scale: 1.03, duration: 0.5, ease: "power3.out" });
          gsap.to(imagesRef.current[idx], {
            scale: 1.1,
            duration: 0.8,
            ease: "power3.out",
          });
        });
        card.addEventListener("mouseleave", () => {
          gsap.to(card, { scale: 1, duration: 0.5, ease: "power3.out" });
          gsap.to(imagesRef.current[idx], {
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
          });
        });
      }
    });
  }, []);

  return (
    <section className="bg-black text-white py-15 px-8">
      <div
      ref={sectionRef}
      className="h-full flex justify-between font-sans py-24"
    >
      <div className="stat-box border-t-gray-400 flex flex-col justify-center items-center">
        <div className="h-[0.5px] w-40 bg-gray-400"></div>
        <h1 className="text-[7rem]">80k</h1>
        <p className="text-xl">km of intensity</p>
      </div>

      <div className="stat-box border-t-gray-400 flex flex-col justify-center items-center">
        <div className="h-[0.5px] w-40 bg-gray-400"></div>
        <h1 className="text-[7rem]">12</h1>
        <p className="text-xl">stages</p>
      </div>

      <div className="stat-box border-t-gray-400 flex flex-col justify-center items-center">
        <div className="h-[0.5px] w-40 bg-gray-400"></div>
        <h1 className="text-[7rem]">14</h1>
        <p className="text-xl">days of rally action</p>
      </div>

      <div className="stat-box flex flex-col gap-8 justify-between items-start text-center">
        <div className="text-[3rem]">Featuring</div>
        <div className="text-lg text-start">
          48hr chrono stage <br /> Marathon <br /> 5,000km of specials
        </div>
      </div>
    </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT SECTION */}
        <div className="flex flex-col justify-between p-10">
          <div>
            <div className="flex justify-start gap-2 items-center mb-10">
              <div className="w-[0.5px] h-3 bg-amber-300"></div>
              <p className="text-[#F2D953] uppercase text-sm font-semibold ">
                Featured Cars
              </p>
            </div>
            <h1 className="text-5xl font-medium leading-tight font-[font2] mb-10">
              Find your
              <br />
              perfect drive
            </h1>
            <p className="text-gray-400 mt-4 font-[font3] text-justify">
              Experience the thrill of top-tier engineering and luxury
              design,all at an unbeatable value for car enthusiasts.Technology
              used by the big brand companies for a fraction of the price.
            </p>
          </div>
          <button className="mt-10 bg-[#F2D953] w-55 text-black font-semibold text-lg px-6 py-3 rounded-lg flex justify-between items-center gap-2 hover:bg-yellow-300 transition">
            View all cars
            <ArrowRight size={22} />
          </button>
        </div>

        {/* CAR CARDS */}
        {cars.map((car, idx) => (
          <div
            key={idx}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer group"
            onMouseEnter={() => setHovered(idx)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* IMAGE */}
            <img
              ref={(el) => (imagesRef.current[idx] = el)}
              src={hovered === idx ? car.hoverImg : car.img}
              alt={car.name}
              className="absolute inset-0 w-full h-full object-cover transition-all duration-500"
            />
            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>
            {/* TEXT OVERLAY */}
            <div className="absolute bottom-6 left-6 z-10">
              <h2 className="text-xl  flex items-center gap-2">
                {car.name}
                <span className="bg-[#F2D953] text-black text-xs font-bold rounded-lg px-2 py-1 ">
                  <ArrowRight size={12} />
                </span>
              </h2>
              <p className="text-gray-300 text-sm mt-1">{car.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Featured;
