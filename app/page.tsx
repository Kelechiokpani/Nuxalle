"use client";
import { SiteLayout } from "@/components/layouts/website-layout";
import Button from "@/components/atoms/button";
import Image from "next/image";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import ServiceCard from "@/components/atoms/ServiceCard";
import { serviceLayerData } from "@/constants";
import LetsChat from "@/components/molecules/lets-chat";
import HeroSession from "@/components/molecules/home/hero-session";
import OurProducts from "@/components/molecules/home/our-products";
import OurWorkflow from "@/components/molecules/home/our-workflow";
import Testimonial from "@/components/molecules/home/Testimonial";
import LatestPosts from "@/components/molecules/home/latest-posts";
import { useRouter } from "nextjs-toploader/app";
import { icons } from "@/public/assets/icons";
import { motion } from "framer-motion";

type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";


export default function Home() {
  const router = useRouter();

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
                    link={card.link}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-dark pt-10 pb-16 text-[#B0B0B0]">
          <div className="container">
            <HeadingComponent
              title="ABOUT US"
              subtitle="We Do What It Takes For Your Business Growth"
              textSize="text-3xl"
              dashColor="bg-white"
              textColor="text-white"
            />

            <div className="pt-20 pb-4">
              <div className="flex flex-col md:flex-row gap-16 items-center">
                <div className="w-full md:w-1/2 text-base font-normal space-y-7 pr-2">
                  <p>
                    At <span className="text-primary">Nuxalle,</span> We have a
                    unique approach to solving problems that is proven, tested
                    and result oriented.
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
                  <Button
                    className="flex items-center space-x-2.5 py-4"
                    onClick={() => router.push("/about")}
                  >
                    <span>More Info</span>
                    <span>{icons.chevronRight}</span>
                  </Button>
                </div>
                <div className="w-full md:w-1/2">
                  <Image
                    src="/assets/images/home/img-02.png"
                    alt=""
                    width={610}
                    height={480}
                    className="object-cover rounded-[23px]"
                  />
                </div>
              </div>
            </div>

            <OurProducts />
          </div>
        </section>

        <section
          style={{
            backgroundImage: "url('/assets/images/value_bg.png')",
            backgroundPosition: "top center",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
          className="relative pt-10 pb-14"
        >
          <div className="container">
            <HeadingComponent
              title="AFFILIATE"
              subtitle="Grow Together, Earn Together"
              textSize="text-3xl"
            />

            <div className="pt-10">
              <div className="flex flex-col lg:flex-row items-center gap-10">
                <div className="w-full lg:w-1/3">
                  <div className="">
                    <motion.h1
                      initial={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.5 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      className="text-2xl sm:text-3xl font-bold text-black"
                    >
                      Why Join Our Affiliate Program?
                    </motion.h1>
                    <motion.p
                      initial={{ opacity: 0, y: 30 }}
                      transition={{ duration: 0.5 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="text-base font-normal text-[#667085] py-3 mb-2"
                    >
                      At <span className="text-primary">Nuxalle,</span> we
                      believe in the power of partnerships. Our affiliate
                      program is designed for individuals and businesses who
                      share our vision of empowering businesses with innovative
                      digital solutions. By joining us, you&#39;ll have the
                      opportunity to earn rewards while playing a key role in
                      introducing African businesses to tools that drive growth
                      and efficiency
                    </motion.p>
                    <Button
                      label="More Info"
                      onClick={() => router.push("/affiliates")}
                    />
                  </div>
                </div>

                <div className="w-full lg:w-1/3">
                  <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    transition={{ duration: 0.5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative max-w-[336px] h-[419px] m-auto object-cover rounded-[8px]"
                  >
                    <Image
                      src="/assets/images/home/img-03.png"
                      alt=""
                      fill
                      className="object-cover rounded-[8px]"
                    />
                  </motion.div>
                </div>

                <div className="w-full lg:w-1/3">
                  <div className="lg:space-y-8 w-full grid grid-cols-2 lg:grid-cols-1 gap-10 lg:gap-0 lg:max-w-[275px]">
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-primary">
                        24/7 Support
                      </h1>
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        Dedicated assistance whenever you need it
                      </p>
                    </div>
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-primary">
                        1200+
                      </h1>
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        Aiming to onboard over 1,200 partners to drive growth
                        across Africa by 2025
                      </p>
                    </div>
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-primary">
                        $10M+
                      </h1>
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        We aim to payout $10m to our partners by 2025
                      </p>
                    </div>
                    <div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-primary">
                        100% Satisfaction
                      </h1>
                      <p className="text-sm font-[500] text-dark pt-2.5">
                        Your success and satisfaction are our priority
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-dark text-white pt-10">
          <div className="container space-y-16">
            <LatestPosts />
            <OurWorkflow />

            <div className=" pb-16">
              <HeadingComponent
                title="TESTIMONIALS"
                subtitle="What People Say About Us"
                textSize="text-3xl"
                dashColor="bg-white"
                textColor="text-white"
              />

              <div className="relative">
                <Testimonial />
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
