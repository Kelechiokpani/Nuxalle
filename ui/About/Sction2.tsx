import Image_Text from "@/components/molecules/Image-Text";
import section  from "../../public/assets/about/P1.png"
import {HeadingComponent} from "@/components/molecules/HeadingComponent";
import React from "react";

const Section2 = () => {

    const content = {
        heading: "How We Started Doing What We Love",
        paragraphs: [
            "We were just a bunch of Computer Science students, bound by a shared passion for innovation. Our minds were constantly buzzing with ideas, and we couldn’t stop thinking about what to build next. It wasn’t long before we realized that this wasn’t just a phase—it was who we were.",
            "With that realization, we then took a bold step to create something meaningful. It started with a small group of friends, but our enthusiasm was contagious. Soon, family members and even strangers joined our journey.",
            "Today, that small group has evolved into Nuzelle—a company dedicated to helping others bring their ideas, products, and businesses to life. Driven by the same passion that brought us together, we’re excited to see what the future holds."
        ],
        companyLink: {
            name: "Nuxalle",
            url: "#"
        },
        image: {
            src: section,
            alt: "team working together"
        }
    };


    const title = "Our Story";
    const subtitle = "How We Started Doing What We Love";

    return (
        <div className="flex justify-center items-center " style={{background:"#1A1A1A", color:"#fff", fontSize:"16px"}}>
        <div className="container">
                <HeadingComponent title={title} subtitle={subtitle} dashColor="bg-white" />
                <Image_Text content={content} imagePosition="right" />
            </div>
        </div>
    );
};

export default Section2;
