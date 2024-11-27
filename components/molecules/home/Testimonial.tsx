"use client"

import React, { useState, useEffect, useRef } from "react";
import Slider from "react-slick";
import Image from "next/image";
import { testimonialData } from "@/constants";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { icons } from "@/public/assets/icons";
import { cn } from "@/lib/utils";

const { arrowLeft, arrowRight, quoteLeft, quoteRight } = icons;

interface Props {
  id: number;
  quote: string;
  author: string;
  company: string;
  image: string;
}

const NextArrow = ({ onClick }: { onClick?: () => void }) => {
    return (
        <div onClick={onClick} className="next-arrow">
            {arrowRight}
        </div>
    );
};

const PrevArrow = ({ onClick }: { onClick?: () => void }) => {
    return (
        <div onClick={onClick} className="prev-arrow">
            {arrowLeft}
        </div>
    );
};

const Testimonial = () => {
    const [nav1, setNav1] = useState<Slider | undefined>(undefined);
    const [nav2, setNav2] = useState<Slider | undefined>(undefined);
    const [activeSlide, setActiveSlide] = useState<number>(0);
    const sliderRef1 = useRef<Slider>(null);
    const sliderRef2 = useRef<Slider>(null);

    useEffect(() => {
        setNav1(sliderRef1.current || undefined);
        setNav2(sliderRef2.current || undefined);
    }, []);

    const handleAfterChange = (current: number) => {
        setActiveSlide(current);
    };
    
    const handleImageClick = (index: number) => {
        if (sliderRef1.current) {
            sliderRef1.current.slickGoTo(index);
        }
    };

    const settingsMain = {
        asNavFor: nav2,
        ref: sliderRef1,
        arrows: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        // autoplay: true,
        // autoplaySpeed: 10000,
        afterChange: handleAfterChange,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        // responsive: [
        //     {
        //         breakpoint: 640,
        //         settings: {
        //             arrows: false,
        //         }
        //     },
        // ]
    };

    const settingsNav = {
        asNavFor: nav1,
        ref: sliderRef2,
        slidesToShow: 3,
        swipeToSlide: true,
        focusOnSelect: true,
        centerMode: true,
        centerPadding: "0px",
        arrows: false,
    };

    return (
        <div className="relative max-w-[460px] md:max-w-[560px] lg:max-w-[660px] m-auto">
            <div className="relative">
                <div className="absolute top-10 left-3 sm:-left-5">{quoteLeft}</div>
                <div className="absolute bottom-0 right-3 sm:-right-5">{quoteRight}</div>

                <Slider {...settingsMain} className="mb-10">
                    {testimonialData.map((testimonial: Props) => (
                        <div key={testimonial.id} className="!flex !w-[80%] sm:max-w-[400px] md:max-w-[480px] m-auto pt-10 text-center text-sm md:text-base font-normal cursor-pointer">
                            <p>{testimonial.quote}</p>
                        </div>
                    ))}
                </Slider>
            </div>

            <Slider {...settingsNav} className="w-full md:max-w-[550px] m-auto">
                {testimonialData.map((testimonial: Props, index) => (
                    <div
                        key={testimonial.id}
                        className={`flex flex-col items-center justify-center text-center transition-opacity duration-100 ease-in-out ${
                          index === activeSlide ? "opacity-100 scale-100" : "opacity-50 scale-75"
                        }`}
                        onClick={() => handleImageClick(index)}
                    >
                        <div className={cn("relative w-[85px] h-[85px] md:w-[100px] md:h-[100px] rounded-full overflow-hidden mb-2 m-auto cursor-pointer",)}>
                            <Image 
                                src={testimonial.image} 
                                alt={testimonial.author} 
                                fill 
                                className="object-cover object-center"
                            />
                        </div>
                        <h2 className="font-bold text-sm sm:text-base text-primary text-center">
                            {testimonial.author}
                        </h2>
                        <p className="font-normal text-sm text-[#D9D9D9] text-center">
                            {testimonial.company}
                        </p>
                    </div>
                ))}
            </Slider>
        </div>
    );
};

export default Testimonial;