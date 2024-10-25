import Image, {StaticImageData} from "next/image";
import H1 from "../../public/assets/about/H1.png"
import H2 from "../../public/assets/about/H2.png"
import H3 from "../../public/assets/about/H3.png"
import H4 from "../../public/assets/about/H4.png"



interface CardData {
    title?: string;
    frontImage: string | StaticImageData;
    backImage: string | StaticImageData;
}


const Section1 = () =>{
    return (
        <section className="text-foreground py-16" style={{background: "#1A1A1A", color: "#fff", fontSize: "16px"}}>
            <div className="container mx-auto px-4">
                <div className="flex flex-col justify-center items-center gap-8 lg:flex-row lg:space-x-4">
                    <Image
                    className="rounded-lg shadow-lg  md:w-1/3 lg:w-auto"
                        src={H1}
                        width={1400}
                        height={1400}
                        alt="Person working"
                    />
                    <Image
                        className="rounded-lg shadow-lg w-full md:w-1/3 lg:w-auto "
                        src={H2}
                        alt="Team collaboration"
                    />
                    <Image
                        className="rounded-lg shadow-lg  md:w-1/3 lg:w-auto"
                        src={H3}
                        width={1400}
                        height={1400}
                        alt="Person working"
                    />
                    <Image
                        className="rounded-lg shadow-lg w-full md:w-1/3 lg:w-auto"
                        src={H4}
                        alt="Working on a laptop"
                    />
                </div>
            </div>
        </section>

    )
}


export default Section1



