import React from "react";
import { Link, useNavigate } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex-col flex items-center justify-center gap-2 ">
      <div className=" flex justify-center items-center">
        <div className="font-bold text-[51px]">Own Your </div>
        <img
          src="https://cdn.prod.website-files.com/674b620145841811bb5c9e73/675225022a5df83f91fe344d_Game.svg"
          loading="lazy"
          alt="Game"
          className="h-[9vh] w-[9vw] -left-1.5"
        />
      </div>
      <div className="flex flex-col justify-center mx-40   items-center ">
        <div className="bg-white  w-full h-[0.5px]"></div>
        <div className="flex justify-center  items-center">
          <div>
            <div>
              <svg
                width="25%"
                height="25%"
                viewBox="0 0 46 43"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M23.9749 25.3154H39.7249L33.8056 33.7741H29.8046H18.7683L12.7847 42.1589H29.6626H40.0141L45.9978 33.7741L45.9978 25.3154V21.1201V16.9248H29.9526L23.9749 25.3154Z"
                  fill="currentColor"
                ></path>
                <path
                  fill-rule="evenodd"
                  clip-rule="evenodd"
                  d="M29.463 0.217773H24.2055H17.862L0 25.6792V42.2178L24.1818 8.62178H30.6452H45.9961V7.78079V0.217773H29.463Z"
                  fill="currentColor"
                ></path>
              </svg>
            </div>
          </div>

          <div className="font-[font3] text-lg text-justify">
            Get the guidance you need to take charge of how your game unfolds —
            from those who know it best.
          </div>

          <div>
            <div className="absolute right-48 top-137">Fg</div>

            <img
              src="https://cdn.prod.website-files.com/674b620145841811bb5c9e73/674cc86090442973261408df_Circles.svg"
              loading="lazy"
              alt=""
              className=" w-60 ml-9"
            />
          </div>
        </div>
      </div>
      {/* <p className="absolute lg:w-[17vw] w-64 lg:right-20 right-0 bottom-60  lg:bottom-48 font-[font1] lg:text-lg text-xs text-justify ">
        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        A72 Shape Your team now and into the future. As an athlete, you have the
        opportunity to earn equity in FreeGame.Whether it’s transitioning to
        coaching, reporting, analysis or something else entirely.
      </p> */}
    </div>
  );
};

export default HomeBottomText;
