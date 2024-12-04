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
import styled from "styled-components";

interface Slide {
    title: string;
    content?: string[];
}

const slidesData: Slide[] = [
    {
        title: "Our Value Proposition",
        content: [

            "We sand  out by inventing the future, offering solutions that redefine industries, and providing end-to-end digital services that elevate brands to global recognition."
        ],
    },
    {
        title: "What Makes Us Different",
        content: [
            
            "We have an African-born global perspective, understanding the nuances of both emerging and developed markets."
        ],
    },
    {
        title: "How We Think",
        content: [
            
            "We think outside the box, and approach that leads to developing disruptive solutions not offered by competitors."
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
            "We employ in-depth examination of your business model and provide. comprehensive, yet cost-effective solutions," ,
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
        <div className="p-4 max-w-md ">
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

                        <div className="flex items-center justify-center">
                            <SlideContent>
                                <SlideContainer>
                                    <h2 className="text-xl font-semibold">{slide.title}</h2>
                                    {slide?.content?.map((paragraph, idx: number) => (
                                        <p key={idx} className="text-muted-foreground mb-2">
                                            {paragraph}
                                        </p>
                                    ))}
                                </SlideContainer>
                                <NavigationContainer>
                                    <Image
                                        src={forward}
                                        width={30}
                                        height={30}
                                        className="mt-5 cursor-pointer"
                                        alt="forward"
                                        onClick={handlePrev}
                                    />
                                    <Image
                                        src={backward}
                                        width={30}
                                        height={30}
                                        className="mt-3 cursor-pointer"
                                        alt="backward"
                                        onClick={handleNext}
                                    />
                                </NavigationContainer>
                            </SlideContent>
                        </div>

                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
}

// mx-auto  max-w-md


const SlideContainer = styled.div`
    padding: 3rem;
    width: 100%;
    margin-right: 1rem;
    border: 1px solid #2563eb;
    border-radius: 0.75rem;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); 
    
    @media (min-width: 768px) {
        width: 60%;
    }
`;

const SlideContent = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
`;

const NavigationContainer = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
`;
export default Carousel