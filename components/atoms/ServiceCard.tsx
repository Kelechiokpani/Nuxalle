import Image, { StaticImageData } from 'next/image';


interface Props {
    icon: string | StaticImageData
    title: string;
    description: string;
}

const ServiceCard = ({icon, title, description}: Props) => {
    return (
        <div className="flex flex-col rounded-xl border-2 border-primary gap-2.5 py-10 px-5 bg-white">
            <div className="">
                <div className="flex justify-start pb-8">
                    <Image
                        src={icon}
                        alt={title}
                        width={80}
                        height={80}
                    />
                </div>
                
                <div className="">
                    <h1 className="flex justify-start text-[25px] font-bold text-primary mb-6">{title}</h1>
                    <p className="text-base font-normal text-[#888888]">{description}</p>
                </div>
            </div>
        </div>
    )
}

export default ServiceCard;