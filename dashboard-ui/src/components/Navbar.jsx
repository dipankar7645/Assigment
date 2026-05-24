import React from "react";

import { FaSearch, FaBars } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className="w-full">
      <div className="bg-white border-b shadow-sm">
        <div className="h-20 px-4 md:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 w-full">

            <div className="relative w-full max-w-[500px]">
              <input
                type="text"
                placeholder="Find influencers to collaborate with"
                className="
                  w-full
                  border
                  border-gray-300
                  rounded-md
                  bg-white
                  py-2 md:py-3
                  pl-4
                  pr-10
                  text-sm md:text-base
                  outline-none
                  focus:border-blue-500
                "
              />

              <FaSearch className="absolute right-4 top-3 md:top-4 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4">
            <button
              className="
                hidden sm:block
                bg-[#d4a65a]
                hover:bg-[#c79542]
                text-white
                px-3 md:px-5
                py-2
                rounded-md
                text-xs md:text-sm
                font-medium
              "
            >
              Upgrade
            </button>

            <button
              className="
                bg-blue-600
                hover:bg-blue-700
                text-white
                px-3 md:px-5
                py-2
                rounded-md
                text-xs md:text-sm
                whitespace-nowrap
              "
            >
              + Create Campaign
            </button>

           
            <div className="flex items-center gap-3 cursor-pointer">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-[#5aa9ff] flex items-center justify-center text-white font-semibold text-sm md:text-base">
              </div>
            </div>
            <button className="text-gray-700 text-2xl">
              <FaBars />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
