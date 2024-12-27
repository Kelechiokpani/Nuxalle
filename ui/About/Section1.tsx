import Image from "next/image";
import about from "../../public/assets/about/about.png";
import hero1 from "../../public/assets/about/H1.png";
import hero from "../../public/assets/about/H3.png";

const Section1 = () => {
  return (
    <section className="h-auto bg-dark flex flex-col justify-end pb-20 bg-[url('/assets/global-bg.png')] bg-cover text-white text-base">
      <div className="container">
        {/* Image for large screens */}
        <div className="hidden lg:flex justify-center items-center">
          <Image
            className="rounded-lg w-full"
            src={about}
            width={1200}
            height={800}
            alt="Large screen - person working"
          />
        </div>

        {/* Image for small screens */}
        <div className="flex lg:hidden justify-center gap-3 items-center">
          <Image
            className="rounded-lg"
            src={hero}
            alt="Small screen - person working"
          />
          <Image
            className="rounded-lg"
            src={hero1}
            alt="Small screen - person working"
          />
        </div>
      </div>
    </section>
  );
};

export default Section1;
