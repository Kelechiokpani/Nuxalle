import { SiteLayout } from "@/components/layouts/website-layout";
import Button from "@/components/atoms/button";
import Image from "next/image";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import ServiceCard from "@/components/atoms/ServiceCard";
import { serviceLayerData, rectangleShapes, avatarImages } from "@/constants";
import LetsChat from "@/components/molecules/lets-chat";
import HeroSession from "@/components/molecules/home/hero-session";
import OurProducts from "@/components/molecules/home/our-products";
import OurWorkflow from "@/components/molecules/home/our-workflow";

export default function Home() {
  return (
    <SiteLayout>
      <HeroSession />
      <div className="">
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
                  <p>
                    At Nuxalle, We have a unique approach to solving problems
                    that is proven, tested and result oriented.
                  </p>
                  <p>
                    We&#39;re not just a company, we&#39;re a gateway to a world
                    of endless possibilities. Our passion for excellence and
                    commitment to pushing the boundaries of what&#39;s possible
                    drive everything we do.
                  </p>
                  <p>
                    With a team of creative visionaries and technical wizards,
                    we craft solutions that are not only innovative but also
                    user-centric. Whether your&#39;re an individual, a small
                    business, or a large enterprise, we have something
                    extraodinary to offer your brand.
                  </p>
                  <Button label="More Info" />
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

            <OurProducts />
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
                    <h1 className="text-3xl font-bold text-black">
                      Why Join the Our Affiliate Program?
                    </h1>
                    <p className="text-base font-normal text-[#667085] py-3 mb-2">
                      At <span className="text-primary">Nuxalle,</span> we
                      believe in the power of partnerships. Our affiliate
                      program is designed for individuals and businesses who
                      share our vision of empowering businesses with innovative
                      digital solutions. By joining us, you&#39;ll have the
                      opportunity to earn rewards while playing a key role in
                      introducing African businesses to tools that drive growth
                      and efficiency
                    </p>
                    <Button label="More Info" />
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
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        Topnotch Response Time
                      </p>
                    </div>
                    <div className="max-w-[220px]">
                      <h1 className="text-3xl font-bold text-primary">1200+</h1>
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        Enrolled Partners since we launch Nuxalle
                      </p>
                    </div>
                    <div className="max-w-[220px]">
                      <h1 className="text-3xl font-bold text-primary">
                        $5.5M+
                      </h1>
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        Amounts Our Partners has Earn so far
                      </p>
                    </div>
                    <div className="max-w-[220px]">
                      <h1 className="text-3xl font-bold text-primary">100%</h1>
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        Satisfaction rate comes from our awesome partners
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="bg-dark text-white pt-10">
          <div className="container">
            <OurWorkflow />

            <div className="pt-16 pb-16">
              <HeadingComponent
                title="TESTIMONALS"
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
                      <p>
                        Without any doubt, I recommend Nuxalle as one of the
                        best web design and digital marketing agencies I&#39;ve
                        worked with. One of the best agencies I&#39;ve came
                        across so far. I would not hesitate to introduce their
                        work to someone else.
                      </p>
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
                        <h2 className="font-bold text-sm text-primary">
                          Romena De Silva
                        </h2>
                        <p className="font-normal text-sm text-[#D9D9D9]">
                          Janet Cosmetics
                        </p>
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
                        <h2 className="font-bold text-sm text-primary">
                          Romena De Silva
                        </h2>
                        <p className="font-normal text-sm text-[#D9D9D9]">
                          Janet Cosmetics
                        </p>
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
                        <h2 className="font-bold text-sm text-primary">
                          Romena De Silva
                        </h2>
                        <p className="font-normal text-sm text-[#D9D9D9]">
                          Janet Cosmetics
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <div className="bg-dark py-16">
        <LetsChat />
      </div>
    </SiteLayout>
  );
}