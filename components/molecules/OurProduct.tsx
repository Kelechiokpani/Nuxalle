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
    <div className="grid grid-cols-1 gap-20 py-10">
      {products.map((product) => (
        <section
          key={product.id}
          className="grid grid-cols-9 items-center shadow-custom-dark rounded-lg py-4 gap-y-4 "
        >
          {/*  */}
          <div className="flex flex-col gap-20 justify-center px-[72px] col-span-5 ">
            <div className="space-y-4">
              <div className="flex items-center gap-2 bg-[#ededed] rounded-[28px] w-fit px-4 py-1">
                <span>{icons.ticket}</span>
                <span className="text-[16px]">Ticketing</span>
              </div>
              <div className="space-y-10">
                <h1 className="font-bold text-center text-[38px]">
                  {product.title}
                </h1>
                <p className="font-medium text-[18px] ">{product.subtitle}</p>
              </div>
            </div>
            <p>
              Discover{" "}
              <a href="#" className="underline text-primary">
                Sick Fashion
              </a>
            </p>
          </div>
          {/* Image */}
          <div className="col-span-4 relative">
            <Image
              src={product.productImage}
              alt="product image"
              sizes="100%"
              className="object-cover"
            />
          </div>
        </section>
      ))}
    </div>
  );
};
