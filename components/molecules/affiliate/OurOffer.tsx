import Image from "next/image";
import Link from "next/link";
import Button from "@/components/atoms/button";
import { icons } from "@/public/assets/icons";

const OurOffer = () => {
    const affiliateBenefits = [
        {
            title: "High Commission Rates",
            desc: "Earn competitive commissions for every sale generated through your referral link. We value your partnership and reward your efforts accordingly"
        },
        {
            title: "Flexible Promotion Options",
            desc: "Promote our services through your website, blog, social media, or email newsletters. You have the freedom to choose how you wish to engage your audience"

        },
        {
            title: "High-Quality Products",
            desc: " Nuxalle offers a range of top-notch digital transformation services that resonate with businesses looking to improve their operations. Our reputation for quality and innovation makes it easy to promote our offerings"
        },
        {
            title: "Support and Resources",
            desc: " Affiliates gain access to a dedicated support team and a wealth of marketing materials, including banners, graphics, and pre-written content to help you succeed"

        }
    ]
    
    return (
        <section className="bg-dark text-white py-24">
            <div className="container md:pt-10">
                <div className="mb-8">
                    <h2 className="text-primary text-base font-bold mb-4">Here is what we offer!</h2>
                    <h3 className="font-bold text-[28px] md:text-[38px] leading-[45px]">Connect and earn more!</h3>
                </div>
                
                <div className="">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="w-full lg:w-1/2">
                            <div className="space-y-10 lg:max-w-[525px]">
                                {affiliateBenefits.map((benefit, index) => (
                                    <p key={index} className="font-[500] text-base md:text-xl text-[#B0B0B0] ml-[30px]">
                                        <span className="text-primary relative before:absolute before:w-2 before:h-2 before:rounded-full before:bg-primary before:top-1/2 before:transform before:-translate-y-1/2 before:left-[-22px]">{benefit.title}:</span> {benefit.desc}
                                    </p>
                                ))}
                            </div> 
                        </div>
                        <div className="w-full lg:w-1/2">
                            <div className="relative w-full h-[400px] max-w-[334px] sm:max-w-[400px] sm:h-[480px] lg:h-[675px] lg:max-w-[505px] m-auto lg:ml-auto rounded-[22px]">
                                <Image
                                    src="/assets/images/affiliate/img-01.png"
                                    alt="hero image"
                                    fill
                                    className="object-cover rounded-[22px]"
                                />
                            </div>
                        </div>
                    </div> 
                    <Link href="/affiliates/sign-up">
                        <Button className="flex items-center space-x-3 py-4 mt-8 xl:-mt-9">
                            <span>Start Now</span>
                            <span className="chevronRight">{icons.angleRight}</span>
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    )

}

export default OurOffer;