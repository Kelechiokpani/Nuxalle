import React from "react";
import Image from "next/image";
import linkedin from "../../public/assets/linkedin.png";
import mail from "../../public/assets/mail.png";
import Nech from "../../public/assets/Chinecherem Nduka.png";
import Victor from "../../public/assets/Victor Adighibe.png";
import Alex from "../../public/assets/Alex Okoji.png";
import Emmanuel from "../../public/assets/Emmalex Sampson.png";
import Mofiyin from "../../public/assets/Mofiyin.png";
import Yetunde from "../../public/assets/Yetunde.png";

import { HeadingComponent } from "./HeadingComponent";

const TeamMate = () => {
  const title = "The Team";
  const subtitle = "Creative People Fueled With Passion";
  const textSize = "text-2xl";

  const teamMembers = [
    {
      id: 1,
      image: Nech,
      role: "Growth Lead",
      fullName: "Chinecherem N.",
      bio: (
        <>
          Our founder, and the mastermind behind our strategies,
          <span className="font-bold"> Nech</span>. Drives innovation and growth
          with flair and precision.
        </>
      ),
      linkedIn: linkedin,
      link: "https://www.linkedin.com/in/chinecheremnduka/",
      mail: mail,
      mailAddress: "nech@nuxalle.com",
    },
    {
      id: 2,
      image: Victor,
      role: "Front-End Lead",
      fullName: "Victor Adighibe",
      bio: (
        <>
          The versatile tech guru, <span className="font-bold"> Victor</span>.
          Bridges the gap between front and back-end to create solutions.
        </>
      ),
      linkedIn: linkedin,
      link: "https://www.linkedin.com/in/victor-adighibe-b4a89923a/",
      mail: mail,
      mailAddress: "victoradighibe@nuxalle.com",
    },
    {
      id: 3,
      image: Mofiyin,
      role: "Product Lead",
      fullName: "Mofiyin Odusola",
      bio: (
        <>
          {" "}
          Our product maestro, <span className="font-bold"> Mo</span>.
          Transforms ideas into impactful solutions that delivers exceptional
          user value{" "}
        </>
      ),
      linkedIn: linkedin,
      link: "https://www.linkedin.com/in/fiyin-odusola/",
      mail: mail,
      mailAddress: "mofiyinodusola@nuxalle.com",
    },
    {
      id: 4,
      image: Alex,
      role: "Mobile Lead",
      fullName: "Alex Okoji",
      bio: (
        <>
          <span className="font-bold"> Alex</span> is the powerhouse,
          engineering seamless mobile and backend functionalities.
        </>
      ),
      linkedIn: linkedin,
      link: "#",
      mail: mail,
      mailAddress: "alexokoji@nuxalle.com",
    },
    {
      id: 5,
      image: Emmanuel,
      role: "Back-End Lead",
      fullName: "Emmanuel Samson",
      bio: (
        <>
          The architect of our mobile and backend solutions,{" "}
          <span className="font-bold"> Ifeanyi</span> crafts robust systems with
          ease.{" "}
        </>
      ),
      linkedIn: linkedin,
      link: "https://www.linkedin.com/in/ifeanyidotdev",
      mail: mail,
      mailAddress: "ifeanyisampson@nuxalle.com",
    },
    {
      id: 6,
      image: Yetunde,
      role: "Design Lead",
      fullName: "Yetunde Yusuf",
      bio: (
        <>
          <span className="font-bold">Yo</span>, our creative genius, crafts
          intuitive and visually stunning solutions, ensuring exceptional user
          experiences.
        </>
      ),
      linkedIn: linkedin,
      link: "http://linkedin.com/in/yetunde-yusuf-07bb98197",
      mail: mail,
      mailAddress: "yetundeyusuf@nuxalle.com",
    },
  ];
  return (
    <div className="space-y-14 py-20">
      {/* Heading */}
      <HeadingComponent title={title} subtitle={subtitle} textSize={textSize} />

      {/* Team  */}
      <section className="gap-10 gap-y-16 my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 container lg:mt-20 ">
        {teamMembers.map((member) => (
          <div key={member.id} className=" flex flex-col items-center ">
            <Image
              src={member.image}
              alt=""
              width={150}
              height={150}
              className="rounded-full border-[5px] border-primary -mb-16"
            />
            <div className="flex flex-col flex-grow gap-8 items-center shadow-[0_2px_4px_0_#00000040] rounded-b-lg rounded-t-[20px] p-6 pt-20">
              <div>
                <h2 className="text-[#B0B0B0] text-sm text-center">
                  {member.role}
                </h2>
                <h1 className="font-bold text-xl text-center">
                  {member.fullName}
                </h1>
              </div>
              <p className="text-center text-sm">{member.bio}</p>

              <div className="flex gap-2">
                <a href={member.link} target="_blank" rel="noopener noreferrer">
                  {" "}
                  <Image src={member.linkedIn} alt="" width={30} />
                </a>
                <a
                  href={`mailto:${member.mailAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src={mail} alt="Email" width={30} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default TeamMate;
