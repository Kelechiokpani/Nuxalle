import { SiteLayout } from "@/components/layouts/website-layout";
import Button from "@/components/atoms/button";
import Image from "next/image";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import ServiceCard from "@/components/atoms/ServiceCard";
import { serviceLayerData } from "@/constants";

export default function Home() {
  return (
    <SiteLayout>
      <div className="">
        <div className="bg-dark pb-40 pt-20">
            <section className="container">
                <div className="flex flex-col md:flex-row gap-12 items-center w-full">
                    
                    <div className="w-1/2">
                        <div className="text-white">
                            <h2 className="relative ml-[45px] mb-4 text-sm font-[500] text-primary before:absolute before:bg-white before:left-[-45px] before:top-1/2 before:transform before:-translate-y-1/2 before:w-[38px] before:h-0.5 before:mr-8 ">Welcome to Nuxelle</h2>
                            <h1 className="text-6xl leading-[72px] mb-6 font-bold capitalize">We provide <span className="text-primary">digital solution </span> for <span className="text-primary relative after:absolute after:bg-primary after:h-[60px] after:w-2">Business</span></h1>
                            <p className="font-normal text-base text-[#B0B0B0] mb-10">We are a digital transformation company with a globally distributed team, working collaboratively with clients worldwide. As dedicated experts, we are passionate about creating user-friendly products that address real challenges. Our commitment to excellence guarantees that our services remain of the highest quality</p>
                            <Button label="Contact Us"/>
                        </div>
                    </div>
                    
                    <div className="w-1/2">
                        <div className="relative flex justify-center ">
                            <div className="w-full max-w-[474px] h-[659px] object-cover relative before:absolute before:border-2 before:border-primary before:h-full before:w-full before:rounded-[23px] before:-right-[35px] before:top-[24px]">
                                <Image
                                    src="/assets/images/home/img-01.png"
                                    alt="home hero"
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            
                            <div className="flex items-center gap-3 bg-white py-2.5 px-3 rounded-[8px] absolute bottom-[30px] -left-[55px]">
                                <div className="relative h-[25px] w-[25px] object-contain">
                                    <Image 
                                        src="/assets/icons/home/flash.svg"
                                        alt=""
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h2 className="font-[500] text-base text-dark">We always deliver <span className="block">Faster than Expected</span> </h2>
                                </div>
                            </div>
                            
                            <div className="flex items-center gap-3 bg-white py-2.5 px-3 rounded-[8px] absolute top-[80px] -left-[32px]">
                                <div className="relative h-[25px] w-[25px] object-contain">
                                    <Image 
                                        src="/assets/icons/home/vector.svg"
                                        alt=""
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                
                                <div className="flex-1">
                                    <h2 className="font-[500] text-base text-dark">At Nuxalle, We Reimages <span className="block">What is Possible</span> </h2>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 bg-white py-2.5 px-3 rounded-[8px] absolute top-[271px] -right-[38px]">
                                <div className="relative h-[25px] w-[25px] object-contain">
                                    <Image 
                                        src="/assets/icons/home/cube.svg"
                                        alt=""
                                        fill
                                        className="object-contain"
                                    />
                                </div>
                                <div className="flex-1">
                                    <h2 className="font-[500] text-base text-dark">We Think Like there is no <span className="block">Box</span> </h2>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </section>
        </div>
        <section className="bg-white py-10">
                <div className="container">
                    <div className="">
                        <HeadingComponent
                            title="Our services"
                            subtitle="We Offer The Best Advanced Services"
                            textSize="text-3xl"
                        />
                    </div>
                    <div className="pt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                          {serviceLayerData.digitalServices.map((card) => (
                              <ServiceCard
                                key={card.id}
                                icon={card.icon}
                                title={card.title}
                                description={card.description}
                                buttonLabel="Learn More"
                              />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="bg-dark py-10 text-white">
                <div className="container">
                    <HeadingComponent
                        title="About Us"
                        subtitle="We Do What It Takes For Business Growth."
                        textSize="text-3xl"
                        dashColor="bg-white"
                        textColor="text-white"
                    />
                        
                    <div className="pt-20 pb-4">
                        <div className="flex flex-col md:flex-row gap-14 items-center">
                            <div className="w-1/2 text-base font-normal space-y-7">
                                <p>At Nuxalle, We have a unique approach to solving problems that is proven, tested and result oriented.</p>
                                <p>We&#39;re not just a company, we&#39;re a gateway to a world of endless possibilities. Our passion for excellence and commitment to pushing the boundaries of what&#39;s possible drive everything we do.</p>
                                <p>With a team of creative visionaries and technical wizards, we craft solutions that are not only innovative but also user-centric. Wheather your&#39;re an individual, a small business, or a large enterprise, we have something extraodinary to offer your brand.</p>
                                
                                <Button label="More Info"/>
                            </div>
                            <div className="w-1/2">
                                <Image
                                    src="/assets/images/home/img-02.png"
                                    alt=""
                                    width={610}
                                    height={480}
                                    className="object-cover"
                                />
                            </div> 
                        </div>
                    </div>    
                </div> 
            </section>
      </div>
    </SiteLayout>
  );
}
