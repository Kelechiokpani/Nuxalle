"use client"
import Image from "next/image";
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import "swiper/css";
import 'swiper/css/pagination';
import { Scrollbar } from 'swiper/modules';
import {useRef} from "react";
import forward from "../../public/assets/about/ion_arrow-forward-outline.png"
import backward from "../../public/assets/about/ion_arrow-forward-outline2.png"

interface Slide {
    title: string;
    content?: string[];
}

const slidesData: Slide[] = [
    {
        title: "Our Value Proposition",
        content: [
            'We employ in-depth examination of your business model and provide. comprehensive, yet cost-effective solutions',
            " Quality is at the forefront of our operations. We strive to deliver products and services that meet the highest standards."
        ],
    },
    {
        title: "Our Unique Offerings",
        content: [
            'We employ in-depth examination of your business model and provide. comprehensive, yet cost-effective solutions',
            " Quality is at the forefront of our operations. We strive to deliver products and services that meet the highest standards."
        ],
    },
    {
        title: "Commitment to Quality",
        content: [
            'We employ in-depth examination of your business model and provide. comprehensive, yet cost-effective solutions',
            " Quality is at the forefront of our operations. We strive to deliver products and services that meet the highest standards."
        ],
    },
    {
        title: "Customer-Centric Approach",
        content: [
            'We employ in-depth examination of your business model and provide. comprehensive, yet cost-effective solutions',
            " Quality is at the forefront of our operations. We strive to deliver products and services that meet the highest standards."
        ],
    },
    {
        title: "Innovative Solutions",
        content: [
            'We employ in-depth examination of your business model and provide. comprehensive, yet cost-effective solutions',
            " Quality is at the forefront of our operations. We strive to deliver products and services that meet the highest standards."
        ],
    }
];




const Carousel =()=> {
    const swiperRef = useRef<SwiperType | null>(null);

    const handleNext = () => {
        if (swiperRef.current) {
            // swiperRef.current.swiper.slideNext();
            swiperRef.current.slideNext();
        }
    };

    const handlePrev = () => {
        if (swiperRef.current) {
            // swiperRef.current.swiper.slidePrev();
            swiperRef.current.slidePrev();
        }
    };


    return (
        <div className="p-4 lg:m-8">
            <Swiper
                // ref={swiperRef}
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                scrollbar={{
                    hide: true,
                }}
                modules={[Scrollbar]}
            >
                {slidesData.map((slide, index:number) => (
                    <SwiperSlide key={index}>
                        <div className="flex sm:block md:block items-center justify-center mx-auto">
                            <div style={{padding:"2rem"}}
                                className="flex-1 bg-background border border-blue-800 rounded-lg shadow-md  ">
                                <h2 className="text-blue-500 text-xl font-semibold ">{slide.title}</h2>
                                <p className="text-muted-foreground mt-8">
                                    {slide.content && slide.content.length > 0 ? slide.content[0] : "No description available."}
                                </p>
                                {slide?.content?.map((paragraph, idx: number) => (
                                    <p key={idx} className="text-muted-foreground mb-2 ax-w-lg mx-auto">
                                        {paragraph}
                                    </p>
                                ))}
                            </div>

                            <div className="flex-col flex items-center space-x-2 " style={{cursor: "pointer", marginLeft:"2rem"}}>
                                <Image src={forward} width={30} height={30} className="mt-2 cursor-pointer"
                                       alt="forward" onClick={handlePrev}/>
                                <Image src={backward} width={30} height={30} className="mt-2 cursor-pointer" alt="forward" onClick={handleNext} />
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}


export default Carousel