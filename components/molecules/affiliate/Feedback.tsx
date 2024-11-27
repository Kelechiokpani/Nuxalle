"use client"

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import { icons } from "@/public/assets/icons";

const Feedback = () => {
    const {doubleQuote, multipleStar, angleRight, angleLeft} = icons;
    const [imageNav, setImageNav] = useState<Slider | undefined>(undefined);
    const [contentNav, setFeedbackNav] = useState<Slider | undefined>(undefined);
    const sliderRef1 = useRef<Slider>(null);
    const sliderRef2 = useRef<Slider>(null);
    
    useEffect(() => {
        setImageNav(sliderRef1.current || undefined);
        setFeedbackNav(sliderRef2.current || undefined);
    }, []);
    
    const next = () => {
        (sliderRef1.current as any)?.slickNext();
        (sliderRef2.current as any)?.slickNext();
    };
    
    const previous = () => {
        (sliderRef1.current as any)?.slickPrev();
        (sliderRef2.current as any)?.slickPrev();
    };
    
    const imageSettings = {
        asNavFor: contentNav,
        ref: sliderRef1,
        arrows: false,
        fade: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 10000,
    };

    const feedbackSettings = {
        asNavFor: imageNav,
        ref: sliderRef2,
        slidesToShow: 1,
        slidesToScroll: 1,
        swipeToSlide: true,
        focusOnSelect: true,
        centerPadding: "50px",
        arrows: false,
    };
    const Feedbacks = [
        {
            id: 1,
            quote: "Partnering with Nuxalle as an affiliate has been a game-changer for my business. The high commission rates, easy-to-use marketing tools, and reliable support team have made it a seamless and rewarding experience. I’ve seen my revenue grow significantly since joining, and the real-time tracking feature allows me to monitor my progress effortlessly. Nuxalle truly values its affiliates and provides all the resources needed to succeed. I highly recommend joining their program!",
            author: "Victor",
            subText: "Someone",
            image: "/assets/images/affiliate/img-02.png",
        },
        {
            id: 2,
            quote: "Partnering with Nuxalle as an affiliate has been a game-changer for my business. The high commission rates, easy-to-use marketing tools, and reliable support team have made it a seamless and rewarding experience. I’ve seen my revenue grow significantly since joining, and the real-time tracking feature allows me to monitor my progress effortlessly. Nuxalle truly values its affiliates and provides all the resources needed to succeed. I highly recommend joining their program!",
            author: "Henry",
            subText: "Mobile Developer",
            image: "/assets/images/affiliate/img-01.png",
        },
    ];
    return (
        <section className="pt-10 pb-10">
            <div className="container">
                <HeadingComponent
                    title="Partner&#39;s Feedback"
                    subtitle="What People Say"
                    textSize="text-3xl"
                />
                
                <div className="pt-24 mb-6 md:max-w-[710px] md:m-auto lg:max-w-[unset] lg:m-[unset]">
                    <div className="relative flex flex-col md:flex-row items-center w-full">
                        <div className="w-full md:w-1/2 relative">
                            <div className="relative max-w-[320px] h-[400px] sm:max-w-[400px] sm:h-[480px] m-auto rounded-[20px]">
                                <Image
                                    src="/assets/images/affiliate/img-03.png"
                                    alt="three line"
                                    width={50}
                                    height={50}
                                    className="-right-[30px] absolute -bottom-[30px]"
                                />
                                 <Image
                                    src="/assets/images/affiliate/img-04.png"
                                    alt="three line"
                                    width={50}
                                    height={50}
                                    className="-left-[30px] absolute -top-[30px]"
                                />
                                <button className="angleLeft" onClick={previous}>
                                    {angleLeft}
                                </button>
                                <button className="angleRight" onClick={next}>
                                    {angleRight}
                                </button>
                                <Slider {...imageSettings}>
                                    {Feedbacks.map((feedback, index) => (
                                        <div key={index} className="relative !flex !justify-center max-w-[320px] h-[400px] sm:max-w-[400px] sm:h-[480px] bg-primary rounded-[20px] m-auto">
                                            <Image 
                                                src={feedback.image}
                                                alt={feedback.image}
                                                fill
                                                className="object-cover rounded-[20px]"
                                            />
                                        </div>
                                    ))}
                                </Slider>
                                <Image
                                    src="/assets/images/affiliate/wave.png"
                                    alt="three line"
                                    width={146}
                                    height={35}
                                    className="m-auto pt-6"
                                />
                            </div>
                        </div>
                        <div className="w-full md:w-1/2 mt-10 md:mt-0 md:ml-4">
                            <div className="flex flex-col space-y-4 mt-16 md:mt-px">
                                <span>{doubleQuote}</span>
                                <span>{multipleStar}</span>
                            </div>
                            
                            <div className="relative md:max-w-[510px] mr-4">
                                <Slider {...feedbackSettings}>
                                    {Feedbacks.map((feedback, index) => (
                                        <div key={index} className="mt-5 md:max-w-[510px] lg:mr-6">
                                            <p className="text-base font-normal text-[#667085] mb-8">{feedback.quote}</p>
                                            <div className="space-y-px">
                                                <h3 className="font-bold text-xl text-[#010101]">{feedback.author}</h3>
                                                <p className="font-normal text-base text-[#717171]">{feedback.subText}</p>
                                            </div>
                                        </div>
                                    ))}
                                </Slider>
                            </div> 
                        </div>
                    </div>
                </div>
            </div>
            
        </section>
    )
}
export default Feedback;