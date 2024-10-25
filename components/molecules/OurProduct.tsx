import React from "react";
import Image from "next/image";
import logo from "../../public/assets/product-logo.png";
import product from "../../public/assets/product-image.png";

export const OurProduct = () => {
  const products = [
    {
      id: 1,
      productLogo: logo,
      title: "SickFashion",
      subtitle: " The easiest way to shop as a physically impaired individual",
      productImage: product,
    },
    {
      id: 2,
      productLogo: logo,
      title: "SickFashion",
      subtitle: " The easiest way to shop as a physically impaired individual",
      productImage: product,
    },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 ">
      {products.map((product) => (
        <section
          key={product.id}
          className="bg-[#EDEDED] rounded-[37px] py-8 px-16 my-4"
        >
          {/*  */}
          <div className="space-y-4">
            <div className="flex gap-4">
              <Image src={product.productLogo} alt="" />
              <h1 className="font-semibold text-2xl lg:text-[31px]">
                {product.title}
              </h1>
            </div>
            <p className="font-medium text-xl lg:text-2xl text-[#667085]">
              {product.subtitle}
            </p>
            <p>
              Discover{" "}
              <a href="#" className="underline text-primary">
                Sick Fashion
              </a>
            </p>
          </div>
          <Image src={product.productImage} alt="" />
        </section>
      ))}
    </div>
  );
};
