import React from "react";
import card1 from "../img/card1img.png";

const Skills = () => {
  return (
    <div>
      <div className="w-[90%] flex items-center flex-col gap-5 m-auto p-4 max-[1000px]:w-full">
        <h1>Skills</h1>
        <div className="w-[100%] flex gap-5">
          <div className="bg-[#f5f5f5] flex flex-col gap-3 w-[90%]">
            <img src={card1} alt="" />
            <div className="flex flex-col gap-3 items-start font1 pl-6 pr-6">
              <h1 className="text-[30px] font-[600]">Speaking</h1>
              <p>
                Improve your English skills and confidence. Live classes and
                interactive lessons online. 20% extra free for a limited time
                only
              </p>
              <p>
                Learn English online and improve your skills through our
                high-quality courses and resources – all designed for adult
                language learners.
              </p>
              <button className="p-4.5 pl-15 text-white pr-15 bg-[black] rounded-[5px] border-2 hover:bg-[white] hover:border-black transition-all cursor-pointer active:bg-black active:text-[white] hover:text-black max-[550px]:w-full">
                Learn more
              </button>
            </div>
          </div>
          <div>
            <div className="flex gap-5 pb-5">
              <div className="w-[50%] bg-[#f5f5f5] pb-5">
                {" "}
                <img src={card1} alt="" />
                <div className="flex flex-col items-start font1 pl-6 pr-6">
                  <h1 className="text-[30px] font-[600]">Speaking</h1>
                  <p>
                    Improve your English skills and confidence. Live classes and
                    interactive lessons online. 20% extra free for a limited
                    time only
                  </p>

                  <button className="p-4.5 pl-15 text-white pr-15 bg-[black] rounded-[5px] border-2 hover:bg-[white] hover:border-black transition-all cursor-pointer active:bg-black active:text-[white] hover:text-black max-[550px]:w-full">
                    Learn more
                  </button>
                </div>
              </div>
              <div className="w-[50%] bg-[#f5f5f5] pb-5">
                {" "}
                <img src={card1} alt="" />
                <div className="flex flex-col items-start font1 pl-6 pr-6">
                  <h1 className="text-[30px] font-[600]">Speaking</h1>
                  <p>
                    Improve your English skills and confidence. Live classes and
                    interactive lessons online. 20% extra free for a limited
                    time only
                  </p>

                  <button className="p-4.5 pl-15 text-white pr-15 bg-[black] rounded-[5px] border-2 hover:bg-[white] hover:border-black transition-all cursor-pointer active:bg-black active:text-[white] hover:text-black max-[550px]:w-full">
                    Learn more
                  </button>
                </div>
              </div>
            </div>
            <div className="w-[100%] flex bg-[#f5f5f5] items-center">
              <div className="flex flex-col gap-3 items-start font1 pl-6 pr-6">
                <h1 className="text-[30px] font-[600]">Speaking</h1>
                <p>
                  Improve your English skills and confidence. Live classes and
                  interactive lessons online. 20% extra free for a limited time
                  only
                </p>
                <button className="p-4.5 pl-15 text-white pr-15 bg-[black] rounded-[5px] border-2 hover:bg-[white] hover:border-black transition-all cursor-pointer active:bg-black active:text-[white] hover:text-black max-[550px]:w-full">
                  Learn more
                </button>
              </div>{" "}
              <img className="w-75" src={card1} alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;
