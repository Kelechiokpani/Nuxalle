import React from "react";
import Image from "next/image";
import linkedin from "../../public/assets/linkedin.png";
import mail from "../../public/assets/mail.png";
import Nech from "../../public/assets/Chinecherem Nduka.png";
import Victor from "../../public/assets/Victor Adighibe.png";
import Okpani from "../../public/assets/Emmanuel Okpani.png";
import Alex from "../../public/assets/Alex Okoji.png";
import Emmanuel from "../../public/assets/Emmalex Sampson.png";
import Williams from "../../public/assets/Williams Cherechi 1.png";

export default function Team() {
  const teamMembers = [
    {
      id: 1,
      image: Nech,
      role: "Chief Entrepreneur",
      fullName: "Chinenecherem N.",
      bio: "The mastermind behind our strategies, Chinecherem. Drives innovation and growth with flair and precision.",
      linkedIn: linkedin,
      link: "https://www.linkedin.com/in/chinecheremnduka/",
      mail: mail,
      mailAddress: "nech@nuxalle.com",
    },
    {
      id: 2,
      image: Victor,
      role: "Software Engineer",
      fullName: "Victor Adighibe",
      bio: "The versatile tech guru, Victor.  Bridges the gap between front and back-end to create solutions.",
      linkedIn: linkedin,
      link: "https://google.com/",
      mail: mail,
      mailAddress: "",
    },
    {
      id: 3,
      image: Okpani,
      role: "Front-End Developer",
      fullName: "Emmanuel Okpani",
      bio: "Our code wizard, Emmanuel.  Turns ideas into seamless digital experiences with his front-end expertise.",
      linkedIn: linkedin,
      link: "https://google.com/",
      mail: mail,
      mailAddress: "",
    },
    {
      id: 4,
      image: Alex,
      role: "Mobile Developer",
      fullName: "Alex Okoji",
      bio: "Alex is the  powerhouse, engineering seamless mobile and backend functionalities.",
      linkedIn: linkedin,
      link: "https://google.com/",
      mail: mail,
      mailAddress: "",
    },
    {
      id: 5,
      image: Emmanuel,
      role: "Mobile Developer",
      fullName: "Emmanuel Samson",
      bio: "The architect of our mobile and backend solutions, Samson crafts robust systems with ease.",
      linkedIn: linkedin,
      link: "https://google.com/",
      mail: mail,
      mailAddress: "",
    },
    {
      id: 6,
      image: Williams,
      role: "Full-stack Developer",
      fullName: "Williams Cherechi",
      bio: "Williams, our full-stack virtuoso, integrates front and back-end technologies to build robust, end-to-end solutions.",
      linkedIn: linkedin,
      link: "https://www.linkedin.com/in/williams-williams-9929421b8/",
      mail: mail,
      mailAddress: "",
    },
  ];
  return (
    <div className="container">
      {/* Heading */}
      <div className="flex items-center justify-center mt-5 mb-2">
        <div className="h-[2px] w-8 bg-black"></div>
        <p className="font-medium text-xs px-1 text-primary">The Team</p>
        <div className="h-[2px] w-8 bg-black"></div>
      </div>
      <h3 className="font-bold text-2xl text-center">
        Creative People Fueled With Passion
      </h3>

      {/* Team  */}
      <section className="gap-4 my-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:container ">
        {teamMembers.map(
          ({
            id,
            role,
            fullName,
            bio,
            image,
            linkedIn,
            link,
            mail,
            mailAddress,
          }) => (
            <div
              key={id}
              className="flex flex-col items-center shadow-xl rounded-md p-4 "
            >
              <Image
                src={image}
                alt=""
                className="rounded-full border-[5px] border-primary w-24 h-24"
              />
              <p className="text-[#B0B0B0] text-xs mt-3">{role}</p>
              <p className="font-bold mb-3 text-lg">{fullName}</p>
              <p className="text-center text-sm">{bio}</p>

              <div className="flex gap-2 my-3">
                <a href={link} target="_blank" rel="noopener noreferrer">
                  {" "}
                  <Image src={linkedIn} alt="" width={30} />
                </a>
                <a
                  href={`mailto:${mailAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src={mail} alt="Email" width={30} />
                </a>
              </div>
            </div>
          )
        )}
      </section>
    </div>
  );
}
