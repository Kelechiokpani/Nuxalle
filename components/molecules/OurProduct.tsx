import React from "react";
import Image from "next/image";
import logo from "../../public/assets/product-logo.png";
import product from "../../public/assets/productSample.png";
import { icons } from "../../public/assets/icons";
export const OurProduct = () => {
  const products = [
    {
      id: 1,
      productLogo: logo,
      title: "Event Id",
      subtitle:
        " Event Id is a Ticketing Management Service (TMS) superior technology in supporting all event organizers from distribution & ticket management, to providing event analysis reports at the end of the event.",
      productImage: product,
    },
    {
      id: 2,
      productLogo: logo,
      title: "Event Id",
      subtitle:
        " Event Id is a Ticketing Management Service (TMS) superior technology in supporting all event organizers from distribution & ticket management, to providing event analysis reports at the end of the event.",
      productImage: product,
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4  ">
      {products.map((product) => (
        <section
          key={product.id}
          className="flex flex-col items-center shadow-custom-dark rounded-lg py-4 gap-y-4  my-4 sm:flex-row"
        >
          {/*  */}
          <div className="space-y-4 px-2 sm:w-1/2">
            <div className="flex items-center gap-2 bg-[#ededed] rounded-[28px] w-fit px-4 py-1">
              <span>{icons.ticket}</span>
              <span className="text-[16px]">Ticketing</span>
            </div>

            <h1 className="font-bold text-center text-[38px]">
              {product.title}
            </h1>
            <p className="font-medium text-[18px] ">{product.subtitle}</p>
            <p>
              Discover{" "}
              <a href="#" className="underline text-primary">
                Sick Fashion
              </a>
            </p>
          </div>
          {/* Image */}
          <div className="sm:w-1/2">
            <Image src={product.productImage} alt="" />
          </div>
        </section>
      ))}
    </div>
  );
};
