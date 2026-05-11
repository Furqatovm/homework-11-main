import React from "react";
import image from "../img/showimg.png";

const Showcase = () => {
  return (
    <div>
      <div className="w-[90%] m-auto p-4 items-center flex justify-between max-[1000px]:w-full max-[550px]:flex-col-reverse">
        <div className="flex flex-col items-start gap-3 max-[550px]:text-center max-[550px]:items-center">
          <h1 className="text-[60px] max-w-90 font-[600] font1 leading-[1.3] max-[990px]:text-[50px]  max-[550px]:text-[40px] max-[550px]:max-w-full">
            Learn <br /> Any Foreign Language
          </h1>
          <p className="text-[#8F95A5] text-[24px] max-w-[500px] pb-6 max-[990px]:text-[20px]">
            With our teachers who write a program for each student, you will be
            able to make your first sketch after the first lesson.
          </p>
          <button className="p-4.5 pl-15 text-white pr-15 bg-[black] rounded-[5px] border-2 hover:bg-[white] hover:border-black transition-all cursor-pointer active:bg-black active:text-[white] hover:text-black max-[550px]:w-full">
            Get started
          </button>
        </div>
        <div>
          <img className="max-[990px]:w-[90vw]" src={image} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Showcase;
