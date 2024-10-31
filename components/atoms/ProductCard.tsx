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
            <div className="w-full flex flex-col justify-start bg-[#EDEDED] px-6 xl:px-16 py-9 rounded-[30px] mb-4 lg:mb-10">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="relative h-[34px] w-[34px] sm:h-[50px] sm:w-[50px] object-cover">
                            <Image 
                                src={avatar}
                                alt="Avatar image"
                                fill
                                className="rounded-full object-cover"
                            />
                        </div>
                        <div className="flex-1">
                            <h2 className="text-2xl lg:text-3xl font-semibold text-dark ">{title}</h2>
                        </div>
                    </div>
                </div>
                <p className="text-[20px] lg:text-[25px] text-[#667085] font-[500] mt-3">{description}</p>
                <div className="flex mt-3 gap-3 mb-5">
                    <p className="text-[17px] lg:text-xl text-[#667085] font-normal ">Discover</p>
                    <Link
                        href="/product"
                    >
                        <p className="underline flex-1 font-semibold text-[17px] lg:text-xl text-primary">SickFashion</p>
                    </Link>
                </div>
                <div className="relative w-full h-[220px] lg:h-[360px] object-cover">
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