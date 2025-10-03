"use client";

import { useRef } from "react";
import Image from "next/image";
import PageLayout from "@/components/layouts/page-layout";
import ServiceCard from "@/components/atoms/ServiceCard";
import { serviceLayerData, contentBlocks } from "@/constants";
import { HeadingComponent } from "@/components/molecules/HeadingComponent";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import { Autoplay, Pagination } from "swiper/modules";

interface SectionProps {
  title: string;
  subtitle: string;
  id?: string;

  data: Array<{
    id: number;
    icon: string;
    title: string;
    description: string;
  }>;
}

interface ContentBlockProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  reverse?: boolean;
}


type Runtime = "nodejs" | "edge";
export const runtime: Runtime = "edge";

export default function Page() {

  const ServiceBlock = ({ title, subtitle, data, id }: SectionProps) => {

    const swiperRef = useRef<SwiperType | null>(null);

    return (
      <div className="pb-16" id={id}>
        <HeadingComponent title={title} subtitle={subtitle} />

        <div className="pt-10 lg:pt-20">
          <Swiper
            className="service-swiper"
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            slidesPerView={1}
            spaceBetween={24}
            loop={true}
            speed={1000}
            grabCursor={true}
            autoplay={{
              delay: 10000,
              disableOnInteraction: false,
              // pauseOnMouseEnter: true,
            }}
            pagination={{
              clickable: true,
              bulletClass: "swiper-pagination-bullet",
              bulletActiveClass: "swiper-pagination-bullet-active",
              horizontalClass: "swiper-pagination-horizontal",
          }}
            modules={[Autoplay, Pagination]}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {data.map((card) => (
              <SwiperSlide
                key={card.id}
                className="flex items-stretch lg:mt-10"
              >
                <ServiceCard
                  icon={card.icon}
                  title={card.title}
                  description={card.description}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    );
  };

  const ContentBlock = ({
    title,
    description,
    imageSrc,
    imageAlt,
    reverse = false,
  }: ContentBlockProps) => (
    <div
      className={`flex flex-col-reverse sm:flex-row ${
        reverse ? "sm:flex-row-reverse" : ""
      } items-center gap-14 sm:gap-10 w-full text-white pb-16 lg:pb-24`}
    >
      <div className="w-full sm:w-1/2 md:px-4">
        <h1 className="text-primary text-2xl xl:text-3xl font-bold mb-5">
          {title}
        </h1>
        <p className="text-sm md:text-base xl:text-xl font-normal">
          {description}
        </p>
      </div>
      <div className="w-full sm:w-1/2 md:px-4">
        <Image src={imageSrc} alt={imageAlt} width={508} height={322} />
      </div>
    </div>
  );

  return (
    <PageLayout
      header={{
        title: "Services",
        sub_title:
          "We are helping real people build brands and businesses that matter",
      }}
    >
      <div className="pt-10 xl:pt-20">
        <section className="px-20 sm:pb-10 container m-auto">
          <ServiceBlock
            id="#digital-products"
            title="DIGITAL PRODUCTS"
            subtitle="We Bring your Digital Products to Life"
            data={serviceLayerData.digitalProducts}
          />
          <ServiceBlock
            id="#it-consulting"
            title="IT CONSULTING"
            subtitle="We offer the Best IT Consultation"
            data={serviceLayerData.digitalServices}
          />
          <ServiceBlock
            id="#digital-services"
            title="DIGITAL SERVICES"
            subtitle="Our Digital Services are Top-Notch"
            data={serviceLayerData.itConsulting}
          />
        </section>

        <section className="bg-dark">
          <div className="px-20 pt-10 xl:pt-20 container m-auto">
            <HeadingComponent
              dashColor="bg-white"
              textColor="text-white"
              title="WHO WE WORK WITH"
              subtitle="We Work With All Genius Seeking Expression"
              textSize="text-3xl"
            />
            <div className="pt-16 lg:pt-24 mt-8">
              {contentBlocks.map((item, index) => (
                <ContentBlock
                  key={index}
                  title={item.title}
                  description={item.description}
                  imageSrc={item.imageSrc}
                  imageAlt={item.imageAlt}
                  reverse={index % 2 === 1}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
