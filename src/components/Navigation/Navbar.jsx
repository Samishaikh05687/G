import React, { useContext, useRef } from "react";
import { NavbarColorContext, NavbarContext } from "../../context/NavContext";

const Navbar = () => {
  const navGreenRef = useRef(null);
  const [navOpen, setNavOpen] = useContext(NavbarContext);
  const [navColor, setNavColor] = useContext(NavbarColorContext);

  return (
    <div className="z-4 flex fixed top-0 w-full items-start justify-between">
      <div className="lg:p-5 p-2 ">
        <div className=" font-[font3] text-white">
          REPRESENTATION FOR <br /> ATHLETES,- BY ATHLETES
        </div>
      </div>
      <div
        onClick={() => {
          setNavOpen(true);
        }}
        onMouseEnter={() => {
          navGreenRef.current.style.height = "100%";
        }}
        onMouseLeave={() => {
          navGreenRef.current.style.height = "0%";
        }}
        className="lg:h-12 h-10 bg-black relative lg:w-[13vw] w-32 group"
      >
        <div
          ref={navGreenRef}
          className=" transition-colors absolute top-0 h-0 w-full"
        ></div>

        <div className=" hover:bg-[#F2D953] hover:text-black  relative h-full  lg:px-12 px-8 flex flex-col justify-center items-end  ">
          <div className="lg:w-18 w-12 h-0.5 bg-white transition-colors"></div>
          <div className="text-white font-[font3] ">MENU</div>
          <div className="lg:w-10 w-6 h-0.5 bg-white  transition-colors"></div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
