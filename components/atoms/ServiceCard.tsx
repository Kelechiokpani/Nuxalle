import Image from "next/image";
import Link from "next/link";
import Button from "@/components/atoms/button";

interface Props {
    icon: string;
    title: string;
    description: string;
    buttonLabel?: string;
}

const ServiceCard = ({ icon, title, description, buttonLabel }: Props) => {
    return (
        <div className="flex flex-col rounded-xl border-2 border-primary gap-2.5 pt-10 pb-8 px-5 bg-white min-h-[480px]">
            <div className="flex-grow flex flex-col">
                <div className="flex justify-start pb-16">
                    <Image
                        src={icon}
                        alt={title}
                        width={80}
                        height={80}
                    />
                </div>
                <div>
                    <h1 className="text-[25px] font-bold text-primary mb-6">{title}</h1>
                    <p className="text-base font-normal text-[#888888]">{description}</p>
                </div>
            </div>
            {buttonLabel && (
                <div className="pt-6">
                    <Link href="/services">
                        <Button label={buttonLabel} />
                    </Link>
                    
                </div>
            )}
        </div>
    );
};

export default ServiceCard;