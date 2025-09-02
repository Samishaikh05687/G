import React from "react";
("use client");

import { TextScroll } from "../components/ui/text-scroll";
import Video from "../components/home/Video";
import HomeHeroText from "../components/home/HomeHeroText";
import HomeBottomText from "../components/home/HomeBottomText";

import Featured from "../components/home/Featured";
import { ArrowRightFromLineIcon, Square } from "lucide-react";
import { Button } from "@/components/ui/button";

import About from "@/components/home/About";
import BrandPage from "@/components/home/BrandPage";
import Carousel from "@/components/ui/carousel";
import Footer from "@/components/common/Footer";

const images = [
  {
    src: "https://images.pexels.com/photos/1637857/pexels-photo-1637857.jpeg",
    title: "Midnight Speed",
    button: "Explore Component",
  },
  {
    src: "https://images.pexels.com/photos/29734616/pexels-photo-29734616.jpeg",
    title: "Matte Finish",
    button: "Explore Component",
  },
  {
    src: "https://images.pexels.com/photos/11685485/pexels-photo-11685485.jpeg",
    title: "Shadow Duo",
    button: "Explore Component",
  },
  {
    src: "https://images.pexels.com/photos/27591735/pexels-photo-27591735.jpeg",
    title: "Night Focus",
    button: "Explore Component",
  },
  {
    src: "https://images.pexels.com/photos/14631572/pexels-photo-14631572.jpeg",
    title: "Supra in Shadows",
    button: "Explore Component",
  },
  {
    src: "https://images.pexels.com/photos/32494406/pexels-photo-32494406.jpeg",
    title: "Defender Mood",
    button: "Explore Component",
  },
  {
    src: "https://images.pexels.com/photos/11536579/pexels-photo-11536579.jpeg", // Replace with actual F1 image later
    title: "Formula One Dark",
    button: "Explore Component",
  },
];

const Home = () => {
  return (
    <div className="text-white">
      {/* Background Video */}
      <div className="h-screen w-screen fixed">
        <Video />
      </div>

      {/* Hero Section */}
      <div className="h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between">
        <HomeHeroText />
        <HomeBottomText />
      </div>

      <About/>

      <div className="h-[190vh] w-screen py-14">
        <div className="text-2xl mb-10 font-[font3] flex justify-center gap-2 items-center">
          <Square size={15} /> Projects
        </div>
        <TextScroll
          className="font-display mb-5 text-center text-3xl font-[font] tracking-widest  text-white dark:text-white md:text-7xl md:leading-[5rem]"
          text="WE LOVE THE GAME  "
          text2="WE CHANGE THE GAME"
          default_velocity={2}
        />

        <div className="border-t border-slate-200 border-b py-14 mx-10 mt-10 mb-20 flex gap-3 justify-between items-center">
          <p className="text-gray-300 text-xl">
            Our projects show our passion. For sports and brands. For fans and
            followers. For success and earnings.
          </p>
          <Button className="bg-white w-40 rounded-full py-8 text-black hover:scale-105 hover:bg-[#F6DB48] transition-all ">
            ALL PROJECTS
            <ArrowRightFromLineIcon />
          </Button>
        </div>
        <Carousel slides={images} />
       
      </div>

     

      {/* Section with Text & Video Inside Image */}
      <div className="bg-white h-[150vh] w-full z-10 text-black">
        <div className="flex justify-between items-center px-10 pt-5">
          <div className="font-extrabold text-[4vw]">FOR</div>
          <div className="font-extrabold text-[4vw]">PLAYERS</div>
          <div className="font-extrabold text-[4vw]">BY</div>
          <div className="font-extrabold text-[4vw]">PLAYERS</div>
        </div>

        <div className="flex justify-between items-center px-10 mt-8">
          <div className="font-[font3] text-[1.25vw] uppercase">Freegame</div>
          <div className="font-[font3] text-[1.25vw] uppercase text-center">
            We stand by the athlete,
            <br />
            not the stat sheet
          </div>
          <div className="font-[font3] text-[1.25vw] uppercase">Freegame</div>
        </div>

        {/* Image with Video Inside */}
        <div className="flex justify-center mt-10 ">
          <div className="relative w-[600px] h-[600px]">
            {/* Background Image */}
            <img
              src="https://cdn.prod.website-files.com/674b620145841811bb5c9e73/674b75dd36220b2dabbf33b2_Comp.svg"
              alt="Background"
              className="w-[150vw] h-[110vh] object-cover z-30"
            />
            {/* Overlay Video */}
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute  top-20 left-10 w-[90%] h-[90%] object-cover"
              poster="https://cdn.prod.website-files.com/674b620145841811bb5c9e73%2F675aaad79e147df6f84abc12_Comp%201_3_1733164163-poster-00001.jpg"
            >
              <source src="https://cdn.prod.website-files.com/674b620145841811bb5c9e73%2F675aaad79e147df6f84abc12_Comp%201_3_1733164163-transcode.mp4" />
              <source src="https://cdn.prod.website-files.com/674b620145841811bb5c9e73%2F675aaad79e147df6f84abc12_Comp%201_3_1733164163-transcode.webm" />
            </video>
          </div>
        </div>
        
      </div>

      

      <Featured />
       <BrandPage/>
       <Footer/>
    </div>
  );
};

export default Home;
