
"use client"
import Image, { StaticImageData } from 'next/image';
import sf1 from"../../public/assets/about/SF1.png"
import sf2 from"../../public/assets/about/SF2.png"
import sf3 from"../../public/assets/about/SF3.png"
import sf4 from"../../public/assets/about/SF4.png"
import sf5 from"../../public/assets/about/SF5.png"
import sf6 from"../../public/assets/about/SF6.png"
import sb1 from"../../public/assets/about/SB1.png"
import sb2 from"../../public/assets/about/SB2.png"
import sb3 from"../../public/assets/about/SB3.png"
import sb4 from"../../public/assets/about/SB4.png"
import sb5 from"../../public/assets/about/SB5.png"
import sb6 from"../../public/assets/about/SB6.png"
import styled from "styled-components";
import {HeadingComponent} from "@/components/molecules/HeadingComponent";
import React from "react";
import Carousel from "@/ui/About/carousel";



const title = "Our Integrity";
const subtitle = "What We Stand For";


interface CardData {
    title?: string;
    frontImage: string | StaticImageData;
    backImage: string | StaticImageData;
}

const Section4 = () => {

    const FlipCard = ({ frontImage, backImage }:CardData) => {
        return (
            <CardContainer className="group relative perspective flex justify-center">
                <Card >
                    <FrontSide className="inset-0">
                        <Image src={frontImage} alt="Front" width={300} />
                    </FrontSide>
                    <BackSide className="inset-0">
                        <Image src={backImage} alt="Back" width={300} />
                    </BackSide>
                </Card>
            </CardContainer>

        )
            ;
    };

    return (
            <div style={{background: "#fff", zIndex: 1}} className=" container mx-auto p-6">
                <HeadingComponent title={title} subtitle={subtitle} />
              <div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <FlipCard frontImage={sf1} backImage={sb1}/>
                    <FlipCard frontImage={sf2} backImage={sb2}/>
                    <FlipCard frontImage={sf3} backImage={sb3}/>
                    <FlipCard frontImage={sf4} backImage={sb4}/>
                    <FlipCard frontImage={sf5} backImage={sb5}/>
                    <FlipCard frontImage={sf6} backImage={sb6}/>
                </div>

                <Carousel/>
            </div>
    );
};


const CardContainer = styled.div`
    perspective: 1000px;
    position: relative;
    z-index: 1;
`;

const Card = styled.div`
    //position: relative;
    width: 105%;
    height: 35rem;
    max-width: 300px;
    //margin-top: 8rem;
    transform-style: preserve-3d;
    transition: transform 0.7s;
    z-index: 1;
    
    &:hover {
        transform: rotateY(180deg);
    }
    @media (min-width: 640px) {
        height: 35rem;
    }

    @media (min-width: 1024px) {
        height: 35rem;
    }
`;

const CardSide = styled.div`
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    border-radius: 0.5rem;
    overflow: hidden;
`;

const FrontSide = styled(CardSide)``;

const BackSide = styled(CardSide)`
    transform: rotateY(180deg);
`;

export default Section4;


