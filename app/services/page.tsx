import React from 'react'
import Image from "next/image";

import PageLayout from '@/components/layouts/page-layout';
import ServiceCard from '@/components/atoms/ServiceCard';
import { serviceLayerData, contentBlocks } from '@/constants';

interface SectionProps {
    title: string;
    subtitle: string;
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
export default function Page() {
    const ServiceBlock = ({ title, subtitle, data }:SectionProps) => (
        <div className="pb-16">
            <div className="flex justify-center items-center flex-col text-center">
                <p className="relative uppercase text-primary text-[13px] font-[500] 
                    before:absolute before:bg-dark before:left-[-40px] before:top-1/2 before:transform before:-translate-y-1/2 before:w-[32px] before:h-0.5 
                    after:absolute after:bg-dark after:right-[-40px] after:top-1/2 after:transform after:-translate-y-1/2 after:w-[32px] after:h-0.5">
                    {title}
                </p>
                <h1 className="font-bold text-[38px]">{subtitle}</h1>
            </div>
            
            <div className="pt-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
                    {data.map((card) => (
                        <ServiceCard
                            key={card.id}
                            icon={card.icon}
                            title={card.title}
                            description={card.description}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
    
    const ContentBlock = ({ title, description, imageSrc, imageAlt, reverse = false }: ContentBlockProps) => (
        <div className={`flex flex-col lg:flex-row ${reverse ? 'lg:flex-row-reverse' : ''} items-center gap-10 w-full text-white pb-24`}>
            <div className="w-1/2 px-4">
                <h1 className="text-primary text-3xl font-bold mb-5">{title}</h1>
                <p className="text-xl font-normal">{description}</p>
            </div>
            <div className="w-1/2 px-4">
                <Image
                    src={imageSrc}
                    alt={imageAlt}
                    width={508}
                    height={322}
                />
            </div>
        </div>
    );

  return (
    <PageLayout
        header={{
        title: "Services",  
        sub_title: "We are helping real people build brands and businesses that matter" // Custom subtitle
      }}
    >
        <div className='pt-20'>
            <section className="px-20 pb-10 container m-auto">
                <ServiceBlock
                    title="Digital Products"
                    subtitle="We Bring your Digital Products to Life"
                    data={serviceLayerData.digitalProducts}
                />
                <ServiceBlock
                    title="Digital Services"
                    subtitle="Our Digital Services are Top-Notch"
                    data={serviceLayerData.digitalServices}
                />
                <ServiceBlock
                    title="IT Consulting"
                    subtitle="We offer the Best IT Consultation"
                    data={serviceLayerData.itConsulting}
                />

            </section>
            
            <section className="bg-dark">
                <div className="px-20 pt-20 container m-auto">
                    <div className="flex justify-center items-center flex-col max-w-2xl text-center m-auto">
                        <p className="relative uppercase text-primary text-[13px] font-[500] 
                            before:absolute before:bg-white before:left-[-40px] before:top-1/2 before:transform before:-translate-y-1/2 before:w-[32px] before:h-0.5 
                            after:absolute after:bg-white after:right-[-40px] after:top-1/2 after:transform after:-translate-y-1/2 after:w-[32px] after:h-0.5">
                            Who we work with
                        </p>
                         <h1 className="font-bold text-[38px] text-white capitalize">We work with all genius seeking expression</h1>
                    </div>
                    <div className="pt-24 mt-8">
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
  )
}