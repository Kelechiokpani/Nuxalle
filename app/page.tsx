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
                            <h1 className="text-6xl leading-[72px] mb-6 font-bold capitalize">We provide <span className="text-primary">digital solution </span> for <span className="text-primary relative after:absolute after:bg-primary after:h-[55px] after:w-2 after:left-full after:top-[59%] after:-translate-y-1/2">Business</span></h1>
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
        <section className="bg-white pt-10 pb-16">
                <div className="container">
                    <HeadingComponent
                        title="OUR SERVICES"
                        subtitle="We Offer The Best Advanced Services"
                        textSize="text-3xl"
                    />
                    <div className="pt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                          {serviceLayerData.productCategory.map((card) => (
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
            
            <section className="bg-dark pt-10 pb-16 text-white">
                <div className="container">
                    <HeadingComponent
                        title="ABOUT US"
                        subtitle="We Do What It Takes For Business Growth."
                        textSize="text-3xl"
                        dashColor="bg-white"
                        textColor="text-white"
                    />
                        
                    <div className="pt-20 pb-4">
                        <div className="flex flex-col md:flex-row gap-16 items-center">
                            <div className="w-1/2 text-base font-normal space-y-7 pr-2">
                                <p>At Nuxalle, We have a unique approach to solving problems that is proven, tested and result oriented.</p>
                                <p>We&#39;re not just a company, we&#39;re a gateway to a world of endless possibilities. Our passion for excellence and commitment to pushing the boundaries of what&#39;s possible drive everything we do.</p>
                                <p>With a team of creative visionaries and technical wizards, we craft solutions that are not only innovative but also user-centric. Whether your&#39;re an individual, a small business, or a large enterprise, we have something extraodinary to offer your brand.</p>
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
                    
                    <div className="pt-10">
                        <HeadingComponent
                            title="Our Products"
                            subtitle="Nuxalle Brings you the Best Digital Products"
                            textSize="text-3xl"
                            dashColor="bg-white"
                            textColor="text-white"
                        />
                        
                        <div className="relative bg-[#EEF0FF] rounded-[24px] mt-14 pt-24 pb-24 overflow-hidden">
                            <div className="flex flex-col justify-center items-center text-center max-w-[535px] m-auto">
                                <h3 className="font-[500] text-base text-black">Introducing</h3>
                                <h1 className="font-bold text-5xl text-black">Nucord</h1>
                                <p className="text-base font-normal text-dark mt-2">Revolutionize your Business and Monitor your Finances</p>
                                <p className="font-normal text-base text-[#667085] mt-6 mb-10">Nucord is an all-in-one app designed to empower small and medium-sized enterprises (SMEs) by simplifying business operations. Nucord provides the tools needed to help your business run smoothly and efficiently. Our platform is built to support SMEs in optimizing workflows, managing teams, and boosting productivity—all in one place.</p>
                                <Button label="Join Waitlist" className="bg-transparent text-primary border-2 border-primary font-bold hover:text-white"/>
                            </div>
                            
                            <div className="">
                                <Image 
                                    src="/assets/images/home/rectangle-01.png"
                                    alt=""
                                    width={460}
                                    height={150}
                                    className="absolute top-[0px] -left-[45px]"
                                />
                                <Image 
                                    src="/assets/images/home/rectangle-02.png"
                                    alt=""
                                    width={460}
                                    height={150}
                                    className="absolute -top-[32px] -left-[105px] -rotate-[4deg]"
                                />
                                <Image 
                                    src="/assets/images/home/person-01.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[33px] left-[340px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-02.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[160px] left-[276px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-03.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[213px] left-[153px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-04.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[276px] left-[285px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-05.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[380px] left-[130px]"
                                />
                                
                                <Image 
                                    src="/assets/images/home/rectangle-03.png"
                                    alt=""
                                    width={460}
                                    height={150}
                                    className="absolute top-[0px] -right-[45px]"
                                />
                                <Image 
                                    src="/assets/images/home/rectangle-04.png"
                                    alt=""
                                    width={460}
                                    height={150}
                                    className="absolute -top-[82px] -right-[136px] rotate-[5deg]"
                                />
                                <Image 
                                    src="/assets/images/home/person-06.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[33px] right-[306px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-07.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[166px] right-[264px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-08.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[167px] right-[58px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-04.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[286px] right-[280px] rounded-full"
                                />
                                <Image 
                                    src="/assets/images/home/person-09.png"
                                    alt=""
                                    width={40}
                                    height={40}
                                    className="absolute top-[350px] right-[120px]"
                                />
                            </div>
                            
                           
                        </div>
                    </div>
                </div> 
            </section>
            
            <section className="bg-custom-gradient relative pt-10 pb-14">
                <div className="container">
                    <HeadingComponent
                        title="AFFLIATE"
                        subtitle="Nuxalle Brings your Ideas to Life"
                        textSize="text-3xl"
                    />
                    
                    <div className="pt-10">
                        <div className="flex flex-col md:flex-row items-center gap-10">
                        
                            <div className="w-1/3">
                                <div className="">
                                    <h1 className="text-3xl font-bold text-black">Why Join the Our Affiliate Program?</h1>
                                    <p className="text-base font-normal text-[#667085] py-3 mb-2">At <span className="text-primary">Nuxalle,</span> we believe in the power of partnerships. Our affiliate program is designed for individuals and businesses who share our vision of empowering businesses with innovative digital solutions. By joining us, you&#39;ll have the opportunity to earn rewards while playing a key role in introducing African businesses to tools that drive growth and efficiency</p>
                                    <Button label="More Info"/>
                                </div>
                            </div>
                            
                            <div className="w-1/3">
                                <div className="relative w-[308px] h-[419px] m-auto object-cover">
                                    <Image
                                        src="/assets/images/home/img-03.png"
                                        alt=""
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                            </div>
                            
                            <div className="w-1/3">
                                <div className="space-y-10">
                                    <div className="max-w-[220px]">
                                        <h1 className="text-3xl font-bold text-primary">24/7</h1>
                                        <p className="text-sm font-[500] text-dark pt-2.5">Topnotch Response Time</p>
                                    </div>
                                    <div className="max-w-[220px]">
                                        <h1 className="text-3xl font-bold text-primary">1200+</h1>
                                        <p className="text-sm font-[500] text-dark pt-2.5">Enrolled Partners since we launch Nuxalle</p>
                                    </div>
                                    <div className="max-w-[220px]">
                                        <h1 className="text-3xl font-bold text-primary">$5.5M+</h1>
                                        <p className="text-sm font-[500] text-dark pt-2.5">Amounts Our Partners has Earn so far</p>
                                    </div>
                                    <div className="max-w-[220px]">
                                        <h1 className="text-3xl font-bold text-primary">100%</h1>
                                        <p className="text-sm font-[500] text-dark pt-2.5">Satisfaction rate comes from our awesome partners</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            
            <section className="bg-dark text-white pt-10">
                <div className="container">
                
                    <HeadingComponent
                        title="How We Work"
                        subtitle="Our Process Workflow"
                        textSize="text-3xl"
                        dashColor="bg-white"
                        textColor="text-white"
                    />
                    
                    <div className="">
                        <div className="flex flex-col md:flex-row gap-10 pt-14 pb-14">
                            <div className="w-1/2">
                                <div className="w-full max-w-[510px]">
                                    <div className="flex flex-col w-full">
                                        <div className="flex w-full gap-8 items-start relative pb-[50px] before:absolute before:top-0 before:bottom-0 before:left-[28px] before:w-px before:bg-primary">
                                            <div className="bg-white p-2.5 border-2 border-primary rounded-full flex items-center justify-center w-14 h-14 z-10">
                                                <h1 className="text-primary font-bold text-[25px]">01</h1>
                                            </div>
                                            
                                            <div className="flex flex-col space-y-3.5">
                                                <h2 className="font-bold text-xl">Consultation</h2>
                                                <p className="text-base font-normal">Our team provides in-depth reporting and analysis, so you stay informed on progress and performance every step of the way.</p>
                                            </div>
                                        </div>
                                        <div className="flex w-full gap-8 items-start relative pb-[50px] before:absolute before:top-0 before:bottom-0 before:left-[28px] before:w-px before:bg-primary">
                                            <div className="bg-white p-2.5 border-2 border-primary rounded-full flex items-center justify-center w-14 h-14 z-10">
                                                <h1 className="text-primary font-bold text-[25px]">02</h1>
                                            </div>
                                            
                                            <div className="flex flex-col space-y-3.5">
                                                <h2 className="font-bold text-xl">Strategy Development</h2>
                                                <p className="text-base font-normal">We combine innovation with practicality to design a roadmap that aligns with where you are now and where you want to go.</p>
                                            </div>
                                        </div>
                                        <div className="flex w-full gap-8 items-start relative pb-[50px] before:absolute before:top-0 before:bottom-0 before:left-[28px] before:w-px before:bg-primary">
                                            <div className="bg-white p-2.5 border-2 border-primary rounded-full flex items-center justify-center w-14 h-14 z-10">
                                                <h1 className="text-primary font-bold text-[25px]">03</h1>
                                            </div>
                                            
                                            <div className="flex flex-col space-y-3.5">
                                                <h2 className="font-bold text-xl">Implementation</h2>
                                                <p className="text-base font-normal">With precision and agility, we launch your transformation initiatives, integrating new technologies and processes that elevate your business.</p>
                                            </div>
                                        </div>
                                        <div className="flex w-full gap-8 items-start relative pb-[50px] before:absolute before:top-0 before:bottom-0 before:left-[28px] before:w-px before:bg-primary">
                                            <div className="bg-white p-2.5 border-2 border-primary rounded-full flex items-center justify-center w-14 h-14 z-10">
                                                <h1 className="text-primary font-bold text-[25px]">04</h1>
                                            </div>
                                            
                                            <div className="flex flex-col space-y-3.5">
                                                <h2 className="font-bold text-xl">Monitoring & Optimization</h2>
                                                <p className="text-base font-normal">We continuously monitor, adapt, and optimize, making sure you&#39;re on track to achieve the best results and a tangible return on your investment.</p>
                                            </div>
                                        </div>
                                        <div className="flex w-full gap-8 items-start relative">
                                            <div className="bg-white p-2.5 border-2 border-primary rounded-full flex items-center justify-center w-14 h-14 z-10">
                                                <h1 className="text-primary font-bold text-[25px]">05</h1>
                                            </div>
                                            
                                            <div className="flex flex-col space-y-3.5">
                                                <h2 className="font-bold text-xl">Reporting & Analysis</h2>
                                                <p className="text-base font-normal">Our team provides in-depth reporting and analysis, so you stay informed on progress and performance every step of the way.</p>
                                            </div>
                                        </div>
                                    </div>
                            
                                </div>
                            </div>
                        
                            <div className="w-1/2">
                                <Image
                                    src="/assets/images/home/img-04.jpg"
                                    alt=""
                                    width={535}
                                    height={342}
                                    className=""
                                />
                            </div>
                        </div>
                    </div>
                    
                    <div className="pt-16 pb-16">
                        <HeadingComponent
                            title="Testimonals"
                            subtitle="What People Say About Us"
                            textSize="text-3xl"
                            dashColor="bg-white"
                            textColor="text-white"
                        />
                        
                        <div className="relative">
                            <div className=" max-w-[680px] m-auto">
                                <div className="flex relative pt-10">
                                    <Image
                                        src="/assets/icons/home/quote-left.svg"
                                        alt="quote-icon-left"
                                        width={13}
                                        height={23}
                                        className="object-contain absolute top-0 left-0"
                                    />
                                    <div className="text-center text-base font-normal w-full md:max-w-[400px] m-auto">
                                        <p>Without any doubt, I recommend Nuxalle as one of the best web design and digital marketing agencies I&#39;ve worked with. One of the best agencies I&#39;ve came across so far. I would not hesitate to introduce their work to someone else.</p>
                                    </div>
                                    <Image
                                        src="/assets/icons/home/quote-right.svg"
                                        alt="quote-icon-right"
                                        width={13}
                                        height={23}
                                        className="object-contain absolute bottom-0 right-0"
                                    />
                                    <div className="absolute top-36 -left-40">
                                    <div className="relative w-[35px] h-[35px] rounded-full border border-primary cursor-pointer hover:bg-white transition ease-in-out duration-300">
                                        <Image 
                                            src="/assets/icons/home/arrow-left.svg"
                                            alt="arrow-left"
                                            fill
                                            className="object-contain p-2.5"
                                        />
                                    </div>
                                    </div>
                                    <div className="absolute top-36 -right-40">
                                        <div className="relative w-[35px] h-[35px] rounded-full border border-primary cursor-pointer hover:bg-white transition ease-in-out duration-300">
                                            <Image 
                                                src="/assets/icons/home/arrow-right.svg"
                                                alt="arrow-right"
                                                fill
                                                className="object-contain p-2.5"
                                            />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-10">
                                    <div className="flex justify-center gap-12 flex-end text-center">
                                    
                                        <div className="flex flex-col items-center justify-end opacity-50">
                                            <div className="relative w-[83px] h-[83px] rounded-full">
                                                <Image
                                                    src="/assets/images/home/testi-img.png"
                                                    alt="testimonial-image"
                                                    fill
                                                    className="object-contain rounded-full"
                                                />
                                            </div>
                                            <h2 className="font-bold text-sm text-primary">Romena De Silva</h2>
                                            <p className="font-normal text-sm text-[#D9D9D9]">Janet Cosmetics</p>
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <div className="relative w-[100px] h-[100px] rounded-full">
                                                <Image
                                                    src="/assets/images/home/testi-img.png"
                                                    alt="testimonial-image"
                                                    fill
                                                    className="object-contain rounded-full"
                                                />
                                            </div>
                                            <h2 className="font-bold text-sm text-primary">Romena De Silva</h2>
                                            <p className="font-normal text-sm text-[#D9D9D9]">Janet Cosmetics</p>
                                        </div>
                                        <div className="flex flex-col items-center justify-end opacity-50">
                                            <div className="relative w-[83px] h-[83px] rounded-full">
                                                <Image
                                                    src="/assets/images/home/testi-img.png"
                                                    alt="testimonial-image"
                                                    fill
                                                    className="object-contain rounded-full"
                                                />
                                            </div>
                                            <h2 className="font-bold text-sm text-primary">Romena De Silva</h2>
                                            <p className="font-normal text-sm text-[#D9D9D9]">Janet Cosmetics</p>
                                        </div>
                                           
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> 
                </div>
            </section>
      </div>
    </SiteLayout>
  );
}
