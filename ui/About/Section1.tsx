import Image from "next/image";
import about from "../../public/assets/about/about.png";

const Section1 = () => {
  return (
    <section className="h-[350px] bg-dark flex flex-col justify-end pb-20 bg-[url('/assets/global-bg.png')] bg-cover"
      // className="text-foreground py-16"
      style={{ background: "#1A1A1A", color: "#fff", fontSize: "16px" }}
    >
      <div className="container">
        <div className="flex flex-col justify-center items-center gap-8 lg:flex-row lg:space-x-4">
          <Image
              className="rounded-lg  w-full"
              src={about}
              width={1400}
              height={1400}
              alt="Person working"
          />
          
        </div>
      </div>
    </section>
  );
};

export default Section1;
