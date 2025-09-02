import React, { useEffect, useRef } from "react";
import { Button } from '../ui/button'
import { ArrowRight } from 'lucide-react'
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const About = () => {
  

 useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".text-left",
      { x: -500, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 2.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".text-left",
          start: "top 80%", // Start anim when element is 80% from top
          toggleActions: "play none none reverse",
        },
      }
    );

    gsap.fromTo(
      ".text-right",
      { x: 500, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 2.5,
        ease: "power3.out",
        
        scrollTrigger: {
          trigger: ".text-right",
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <div className='h-[175vh]  py-36 bg-white'>
    <div className=' w-screen flex justify-center flex-col items-center  '>
     <div className='w-[90vw] top-0 flex justify-center items-center flex-col gap-10'>
      <p className='text-[#2C2C2C] text-2xl text-center'>G is the first port of call for all those who dare to do great things in sports. We bring people,brands and platforms together in sports. For over 30 years.</p>
      <Button className='bg-black w-60 rounded-full py-10 text-md hover:bg-black hover:scale-105 transition-all'>MORE ABOUT US <ArrowRight/></Button>
     </div>
     </div>
     <div className="relative mt-20">
      <div  className="mt-30 ml-2 text-left ">
        <h1 className="text-[#2C2C2C] text-[80px] font-[font2] tracking-wider">
          WE BELIEVE IN THE POWER
        </h1>
      </div>
      <div  className="text-right absolute right-0 mr-3 leading-[4rem]">
        <h1 className="text-border text-[80px] font-[font2] tracking-wider">
          OF SPORT
        </h1>
      </div>
    </div>
    <div className="absolute top-[71.3rem] left-90 z-0">

      <img src="/cs-2.png" className="h-[90vh] " />
    </div>
     </div>
  )

}

export default About