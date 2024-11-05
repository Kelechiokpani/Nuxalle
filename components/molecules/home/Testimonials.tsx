"use client"

import { Swiper, SwiperSlide} from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';
import 'swiper/css/navigation';
import Image from "next/image";
import {testimonialData} from "@/constants";
import { icons } from "@/public/assets/icons";
import { useRef } from "react";

const {arrowLeft, arrowRight, quoteLeft, quoteRight} = icons;

interface Props {
    id: number;
    quote: string;
    author: string;
    company: string;
    image: string;
}

const Testimonials = () => {
    const swiperRef = useRef<SwiperType | null>(null);
    
    const handleNext = () => {
        if (swiperRef.current) {
            swiperRef.current.slideNext();
        }
    };

    const handlePrev = () => {
        if (swiperRef.current) {
            swiperRef.current.slidePrev();
        }
    };
    
    return (
        <div className="relative max-w-[660px] m-auto">
            <div className="absolute top-[30px] -left-5">{quoteLeft}</div>
            <div className="absolute top-[136px] -right-5">{quoteRight}</div>
            
            <Swiper
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                slidesPerView={1}
                loop={true}
                speed={1000}
            >
                {testimonialData.map((testimonial: Props) => (
                    <SwiperSlide key={testimonial.id}>
                        <div key={testimonial.id} className="flex relative pt-10">
                            <div className="text-center text-base font-normal w-full md:max-w-[400px] m-auto">
                                <p>{testimonial.quote}</p>
                            </div>
                        </div>
                        <div className="mt-10">
                            <div className="flex justify-center gap-12 text-center">
                                {[0, 1, 2].map((_, index) => (
                                    <div
                                        key={index}
                                        className={`flex flex-col items-center ${index === 1 ? '' : 'opacity-50 justify-end'}`}
                                    >
                                        <div
                                            className={`relative ${index === 1 ? 'w-[100px] h-[100px]' : 'w-[83px] h-[83px]'} rounded-full`}
                                        >
                                            <Image
                                                src={testimonial.image}
                                                alt={testimonial.image}
                                                fill
                                                className="object-contain rounded-full"
                                            />
                                        </div>
                                        <h2 className="font-bold text-sm text-primary">{testimonial.author}</h2>
                                        <p className="font-normal text-sm text-[#D9D9D9]">{testimonial.company}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            <div className="flex items-center justify-center absolute top-36 -left-40 w-[35px] h-[35px] rounded-full border border-primary cursor-pointer hover:bg-white transition ease-in-out duration-300"
                onClick={handlePrev}
            >
                {arrowLeft}
            </div>
            <div className="flex items-center justify-center absolute top-36 -right-40 w-[35px] h-[35px] rounded-full border border-primary cursor-pointer hover:bg-white transition ease-in-out duration-300"
                onClick={handleNext}
            >
                {arrowRight}
            </div>
            
        </div>
    )
}

export default Testimonials