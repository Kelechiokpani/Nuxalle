"use client"

import Image from "next/image";
import Link from "next/link";
import Button from "@/components/atoms/button";
import CountUp from 'react-countup';

const Hero = () => {
    return (
        <section className="w-full bg-dark flex pt-10 pb-24 text-white">
            <div className="container w-full">
                <div className="relative flex flex-col lg:flex-row gap-12 w-full z-10 lg:before:absolute lg:before:bg-[url('/assets/global-bg.png')] lg:before:bg-center lg:before:w-full lg:before:h-full lg:before:bg-no-repeat lg:before:-top-[190px] lg:before:-z-10">
                    <div className="w-full lg:w-1/2">
                        <div className="">
                            <h2 className="mb-4 text-base font-semibold text-primary">
                                Join Our Affliate Program
                            </h2>
                            <h1 className="text-[40px] leading-[48px] xl:text-6xl xl:leading-[70px] xl:max-w-[540px] mb-6 font-bold capitalize">Partner with <span className="text-primary">Nuxalle</span> and Grow Together!</h1>
                            <h2 className="font-bold text-base text-primary mb-6 xl:max-w-[450px]">Yes, you too can earn passive income online by <span className="font-normal text-white">helping businesses discover the solutions they need!</span></h2>
                            <Link href="/affiliates/sign-up">
                                <Button label="Register Now" />
                            </Link>
                            <div className="flex items-center space-x-6 mt-6">
                                <Image
                                    src="/assets/images/affiliate/people.png"
                                    alt="users img"
                                    width={139}
                                    height={42}
                                />
                                <span 
                                    className="text-primary font-bold text-base">
                                    <CountUp start={0} end={236} duration={4.7} suffix="+"/> Happy Partners   
                                </span>
                            </div>
                            
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2">
                        <div className="relative w-full max-w-[420px] h-[360px] sm:max-w-[600px] sm:h-[516px] object-contain m-auto">
                            <Image
                                src="/assets/images/affiliate/hero-img.png"
                                alt="hero image"
                                fill
                                className="object-contain"
                            />
                        </div>
                    </div>
                </div>
                
                <div className="flex flex-col-reverse md:flex-row gap-4 md:gap-12 md:items-center pt-16">
                    <div className="w-full md:w-1/2">
                        <p className="w-full lg:max-w-[410px] text-[#B0B0B0] text-base font-normal">
                            At Nuxalle, we believe in the power of collaboration and mutual success. That&#39;s why we&#39;ve 
                            designed an affiliate partnership program that allows you to earn while helping businesses and individuals 
                            access our innovative solutions. Whether you&#39;re a tech influencer, a content creator, or an industry leader, 
                            our program is tailored to help you maximize your earnings while providing value to your audience.
                        </p>
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-primary font-bold text-[25px] md:leading-[37px] md:pl-4">Our Affiliate Philosophy</h2>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default Hero;