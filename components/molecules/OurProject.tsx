import React from "react";
import Image from "next/image";
import image from "../../public/assets/project-1.png";
import samplePhoto from "../../public/assets/Wizkid coin.png";
import { icons } from "@/public/assets/icons";

export const OurProject = () => {
  return (
    <section className="flex flex-col justify-center py-2 items-center gap-10 md:flex-row">
      {/*  */}
      <div className="bg-[#EDEDED] rounded-[37px] w-1/2 flex items-center justify-center">
        <Image src={image} alt="" className="" />
      </div>
      {/*  */}
      <div className="w-1/2 space-y-4">
        <Image src={samplePhoto} alt="" />
        <div className="flex">
          <h2 className="font-semibold text-xl md:text-2xl">
            $WIZKID - Mobile app design <br /> for a meditation and <br />{" "}
            mindfulness app.
          </h2>
          <a href="#">{icons.arrow}</a>
        </div>
        {/*  */}
        <p className="text-[#667085] text-sm md:text-[16px]">
          This project emphasizes simplicity, intuitive navigation, and a
          soothing aesthetic to enhance the user experience, helping users
          easily integrate mindfulness practices into their daily lives.
        </p>

        <div className="flex flex-col text-[13px] gap-2 text-center md:flex-row">
          <p className=" border border-[#667085] rounded-[30px] py-1 px-2">
            Mobile App Design
          </p>
          <p className=" border border-[#667085] rounded-[30px] py-1 px-2">
            App Prototyping
          </p>
          <p className=" border border-[#667085] rounded-[30px] py-1 px-2">
            Iteraction Design
          </p>
        </div>
      </div>
    </section>
  );
};
