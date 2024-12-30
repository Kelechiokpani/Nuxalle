import Image from "next/image";

const Section1 = () => {
  return (
    <section className="h-auto bg-dark flex flex-col justify-end pb-20 bg-[url('/assets/global-bg.png')] bg-cover text-white text-base">
      <div className="container">
        {/* Image for large screens */}
        <div className="hidden lg:flex justify-center items-center">
          <Image
            className="rounded-lg w-full"
            src={"/assets/about/about.png"}
            width={1200}
            height={800}
            alt="Large screen - person working"
          />
        </div>

        {/* Image for small screens */}
        <div className="flex lg:hidden justify-center gap-3 items-center">
          <Image
            className="rounded-lg"
            src={"/assets/about/H3.png"}
            alt="Small screen - person working"
            width={280}
            height={230}
          />
          <Image
            className="rounded-lg"
            src={"/assets/about/H1.png"}
            alt="Small screen - person working"
            width={280}
            height={230}
          />
        </div>
      </div>
    </section>
  );
};

export default Section1;
