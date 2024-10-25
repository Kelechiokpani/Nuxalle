import Image from "next/image";
import Link from "next/link";

interface Props {
    // id: number;
    avatar: string;
    title: string;
    description: string;
    productCover: string;
}

const ProductCard = ({title, description, avatar, productCover}: Props) => {
    return (
        <div className="">
            <div className="flex w-full flex-col justify-start bg-[#EDEDED] px-16 py-9 rounded-[30px] mb-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-[50px] w-[50px] object-cover">
                            <Image 
                                src={avatar}
                                alt="Avatar image"
                                width={50}
                                height={50}
                                className="rounded-full object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-3xl font-semibold text-dark ">{title}</h2>
                        </div>
                    </div>
                </div>
                <p className=" text-[25px] text-[#667085] font-[500] mt-3">{description}</p>
                <div className="flex mt-3 gap-3 mb-5">
                    <p className="text-xl text-[#667085] font-normal ">Discover</p>
                    <Link
                        href="/home"
                    >
                        <p className="underline flex-1 font-semibold text-xl text-primary">SickFashion</p>
                    </Link>
                </div>
                <div className="relative w-[479px] h-[360px] object-cover">
                    <Image
                        src={productCover}
                        alt="product image"
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </div>
    )
}

export default ProductCard;