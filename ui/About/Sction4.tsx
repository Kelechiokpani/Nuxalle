"use client";
import Image, { StaticImageData } from "next/image";
import sf1 from "../../public/assets/about/SF1.png";
import sf2 from "../../public/assets/about/SF2.png";
import sf3 from "../../public/assets/about/SF3.png";
import sf4 from "../../public/assets/about/SF4.png";
import sf5 from "../../public/assets/about/SF5.png";
import sf6 from "../../public/assets/about/SF6.png";
import sb1 from "../../public/assets/about/SB1.png";
import sb2 from "../../public/assets/about/SB2.png";
import sb3 from "../../public/assets/about/SB3.png";
import sb4 from "../../public/assets/about/SB4.png";
import sb5 from "../../public/assets/about/SB5.png";
import sb6 from "../../public/assets/about/SB6.png";
import styled from "styled-components";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import React from "react";
import Carousel from "@/ui/About/carousel";

const title = "Our Integrity";
const subtitle = "What We Stand For";

//
// interface CardData {
//   title?: string;
//   frontImage: string | StaticImageData;
//   backImage: string | StaticImageData;
// }


interface CardData {
  frontImage: string | StaticImageData;
  backImage: string | StaticImageData;
  title: string;
  firstPart: string;
  secondPart: string;
}

const cardData: CardData[] = [
  {
    frontImage: sf1,
    backImage: sb1,
    title: "Quality",
    firstPart: "We relentlessly pursue the highest quality in everything we do.",
    secondPart: "We are committed to delivering the highest quality products and services.",
  },
  {
    frontImage: sf2,
    backImage: sb2,
    title: "Innovation",
    firstPart: "Challenging the status quo and finding groundbreaking solutions.",
    secondPart: "We are driven to create solutions that push boundaries and solve real-world problems.",
  },
  {
    frontImage: sf3,
    backImage: sb3,
    title: "Impact",
    firstPart: "Creating products and services that make a positive difference in the world.",
    secondPart: "We aim to change the world through our products, services, and business practices.",
  },
  {
    frontImage: sf4,
    backImage: sb4,
    title: "Customer-Centricity",
    firstPart: "Prioritizing the needs and desires of our customers above all else.",
    secondPart: "We ensure our customer satisfaction drives every decision and action we take.",
  },
  {
    frontImage: sf5,
    backImage: sb5,
    title: "Collaboration",
    firstPart: "Respecting diverse perspectives and backgrounds—a culture where teamwork and creativity thrive.",
    secondPart: "We are committed to building meaningful partnerships that drive collective success.",
  },
  {
    frontImage: sf6,
    backImage: sb6,
    title: "Work Culture",
    firstPart: "Fostering a culture where people enjoy their work, take initiative, and make impactful decisions.",
    secondPart: "We are driven, enthusiastic, and have a strong work ethic.",
  },
];


const Section4 = () => {

  const FlipCard = ({ frontImage, title, firstPart, secondPart }: CardData) => {
    return (
      <CardContainer className="group relative perspective flex justify-center">
        <Card>
          <FrontSide className="inset-0">
            <Image src={frontImage} alt="Front" width={300} />
          </FrontSide>
          <BackSide className="inset-0">
            <div className="mt-20 p-6">
              <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-8">
                {title}
              </h3>
              <p className="text-center text-sm md:text-base text-gray-700 dark:text-gray-300" style={{marginBottom:"4rem"}}>
                {firstPart}
              </p>
              <p className="text-center text-sm md:text-base text-gray-700 dark:text-gray-300 ">
                {secondPart}
              </p>
            </div>
            {/*<Image src={backImage} alt="Back" width={300}/>*/}
          </BackSide>
        </Card>
      </CardContainer>
    );
  };

  return (
      <div
          style={{
            background: "#fff",
            backgroundImage: 'url("/assets/images/value_bg.png")',
            backgroundRepeat: "no-repeat",
          }}
          className="bg-[url('/assets/images/value_bg.png')] bg-auto bg-top "
    >
      <div className="container p-6 lg:pt-20">
        <HeadingComponent title={title} subtitle={subtitle}/>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">
          {cardData.map((card, index) => (
              <FlipCard
                  key={index}
                  frontImage={card.frontImage}
                  backImage={card.backImage}
                  title={card.title}
                  secondPart={card.secondPart}
                  firstPart={card.firstPart}
              />
          ))}
        </div>

        {/*<div className="grid grid-cols-3 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-20">*/}
        {/*  <FlipCard frontImage={sf1} backImage={sb1} />*/}
        {/*  <FlipCard frontImage={sf2} backImage={sb2} />*/}
        {/*  <FlipCard frontImage={sf3} backImage={sb3} />*/}
        {/*  <FlipCard frontImage={sf4} backImage={sb4} />*/}
        {/*  <FlipCard frontImage={sf5} backImage={sb5} />*/}
        {/*  <FlipCard frontImage={sf6} backImage={sb6} />*/}
        {/*</div>*/}
        <Carousel/>

      </div>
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
  height: 38rem;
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

const FrontSide = styled(CardSide)`
  height: 30rem;
`;

const BackSide = styled(CardSide)`
  transform: rotateY(180deg);
  background-color: #fff;
  border: 3px solid #0778FD;
  display: flex;
  height: 30rem;
  text-align: center;
`;



export default Section4;
