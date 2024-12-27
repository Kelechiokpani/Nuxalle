import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";

interface FlippingCardProps {
  imageSrc: string | StaticImageData;
  firstText: { text: string; color: string }[];
  secondText: { text: string; color: string }[];
}

const FlippingCard: React.FC<FlippingCardProps> = ({
  imageSrc,
  firstText,
  secondText,
}) => {
  const [isFlipped, setIsFlipped] = useState(true);

  const handleMouseEnter = () => {
    setIsFlipped(false);
  };

  const handleMouseLeave = () => {
    setIsFlipped(true);
  };

  return (
    <div
      className="perspective-1000 w-64 h-80 mx-auto"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`relative w-full h-full duration-500 transform ${
          isFlipped ? "rotate-y-180" : ""
        }`}
      >
        {/* Front Side (Image) */}
        <div className={`absolute backface-hidden w-full h-full`}>
          <Image
            src={imageSrc}
            alt="Flipping card front"
            className="w-full h-full object-cover transform scale-x-[-1]"
            width={500}
            height={700}
          />
        </div>

        {/* Back Side (Text) */}
        <div
          className={`absolute backface-hidden w-full h-full bg-white border-2 border-primary flex items-center justify-center ${
            isFlipped ? "rotate-y-180" : "rotate-y-0"
          }`}
        >
          <div className="p-8 text-left font-medium">
            <h3 className="">
              {firstText.map((item, index) => (
                <span key={index} className={item.color}>
                  {item.text}
                </span>
              ))}
            </h3>
            <p className="mt-10">
              {secondText.map((item, index) => (
                <span key={index} className={item.color}>
                  {item.text}
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlippingCard;
