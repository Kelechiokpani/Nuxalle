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
import React, { ReactNode } from "react";
import Carousel from "@/ui/About/carousel";

const title = "Our Integrity";
const subtitle = "What We Stand For";

interface CardData {
  frontImage: string | StaticImageData;
  backImage: string | StaticImageData;
  title: string;
  firstPart: ReactNode[];
  secondPart: ReactNode[];
}

// <span style={{color:"#0778FD"}}></span>
const cardData: CardData[] = [
  {
    frontImage: sf1,
    backImage: sb1,
    title: "Quality",
    firstPart: [
      <p key="1">We relentlessly pursue of</p>,
      <p key="2" style={{ color: "#0778FD" }}>
        the highest quality
      </p>,
      <p key="3">in everything we do.</p>,
    ],
    secondPart: [
      <p key="1">We are committed to</p>,
      <p key="2" className="gap-6">
        <span style={{ color: "#0778FD" }}> delivering </span>
        the
        <span style={{ color: "#0778FD" }}> highest </span>
      </p>,
      <p key="1" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>quality</span> products and services.
      </p>,
    ],
  },
  {
    frontImage: sf2,
    backImage: sb2,
    title: "Innovation",
    firstPart: [
      <p key="1">Challenging the status</p>,
      <p key="2">quo and finding</p>,
      <p key="3" style={{ color: "#0778FD" }}>
        groundbreaking
      </p>,
      <p key="4" style={{ color: "#0778FD" }}>
        solutions
      </p>,
    ],
    secondPart: [
      <p key="1" className="gap-6">
        We are driven to <span style={{ color: "#0778FD" }}>create</span>
      </p>,
      <p key="2">
        <span style={{ color: "#0778FD" }}>solutions</span>
        that push
      </p>,
      <p key="3">boundaries and solve</p>,
      <p key="4">real-world problems.</p>,
    ],
  },
  {
    frontImage: sf3,
    backImage: sb3,
    title: "Impact",
    firstPart: [
      <p key="1" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>Creating products</span> and
      </p>,
      <p key="2" className="gap-6">
        <span style={{ color: "#0778FD" }}>services</span> that make a
      </p>,
      <p key="3" className="gap-6">
        <span style={{ color: "#0778FD" }}>positive difference </span> in{" "}
      </p>,
      <p key="3">the world.</p>,
    ],
    secondPart: [
      <p key="1" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>We aim to change </span> the
      </p>,
      <p key="1" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>world </span> through our
      </p>,
      <p key="3">products, services, and</p>,
      <p key="3"> business practices.</p>,
    ],
  },
  {
    frontImage: sf4,
    backImage: sb4,
    title: "Customer-Centricity",
    firstPart: [
      <p key="1" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>Prioritizing the </span> needs
      </p>,
      <p key="2" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>and desires </span> of our
      </p>,
      <p key="3"> customers above all </p>,
      <p key="4"> else.</p>,
    ],
    secondPart: [
      <p key="1"> We ensure our</p>,
      <p key="2" style={{ color: "#0778FD" }}>
        {" "}
        customer satisfaction
      </p>,
      <p key="3"> drives every decision</p>,
      <p key="4"> and action we take.</p>,
    ],
  },
  {
    frontImage: sf5,
    backImage: sb5,
    title: "Collaboration",
    firstPart: [
      <p key="1" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>Respecting </span> diverse
      </p>,
      <p key="2" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>perspectives </span> and
      </p>,
      <p key="3" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>backgrounds—a </span> culture
      </p>,
      <p key="4"> where teamwork and</p>,
      <p key="5">creativity thrive.</p>,
    ],
    secondPart: [
      <p key="1">We are committed to</p>,
      <p key="2" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>Respecting </span> diverse
      </p>,
      <p key="3" className="gap-6">
        {" "}
        building <span style={{ color: "#0778FD" }}>meaningful </span>{" "}
      </p>,
      <p key="3" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>partnerships </span> that drive{" "}
      </p>,
      <p key="4">collective success.</p>,
    ],
  },
  {
    frontImage: sf6,
    backImage: sb6,
    title: "Work Culture",
    firstPart: [
      <p key="1">Fostering a culture </p>,
      <p key="2" className="gap-6">
        {" "}
        where <span style={{ color: "#0778FD" }}>people enjoy their </span>{" "}
      </p>,
      <p key="3" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>
          work, take initiative,{" "}
        </span> and{" "}
      </p>,
      <p key="5" style={{ color: "#0778FD" }}>
        make impactful
      </p>,
      <p key="5">decisions.</p>,
    ],
    secondPart: [
      <p key="2" className="gap-6">
        {" "}
        We are <span style={{ color: "#0778FD" }}>driven </span>{" "}
      </p>,
      <p key="2" className="gap-6">
        {" "}
        <span style={{ color: "#0778FD" }}>enthusiastic </span> and have{" "}
      </p>,
      <p key="2" className="gap-6">
        {" "}
        a <span style={{ color: "#0778FD" }}>enthusiastic </span> strong work
        ethic.
      </p>,
    ],
  },
];

const Section4 = () => {
  const FlipCard = ({ frontImage, firstPart, secondPart }: CardData) => {
    return (
      <CardContainer className="group relative perspective flex justify-center">
        <Card>
          <FrontSide className="inset-0">
            <Image src={frontImage} alt="Front" width={300} />
          </FrontSide>
          <BackSide className="inset-0">
            <div
              className="mt-20 "
              style={{ marginTop: "2rem", padding: "4rem" }}
            >
              {/* <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-8 ">
                {title}
              </h3> */}
              <div className="text-start text-md font-medium mb-4">
                {firstPart.map((element, index) => (
                  <div className="gap-6" key={index}>
                    {element}
                  </div>
                ))}
              </div>
              <div className="text-start text-md font-medium ">
                {secondPart.map((element, index) => (
                  <div className="gap-6" key={index}>
                    {element}
                  </div>
                ))}
              </div>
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
        <HeadingComponent title={title} subtitle={subtitle} />
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-20"
          style={{ marginTop: "3rem" }}
        >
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

        <Carousel />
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
  border: 3px solid #0778fd;
  display: flex;
  height: 30rem;
  text-align: start;
  gap: 4rem;
`;

export default Section4;
