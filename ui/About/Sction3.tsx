import Text_Card from "@/components/molecules/Text-card";

const Section3 = () => {
  const content = [
    {
      title: "Our Mission",
      content: [
        "We are on a mission to empower businesses, organizations, and individuals to achieve their full potential with the foremost technologies strategies.",
        "We aim to provide the tools, strategies, and support needed to turn your vision into reality.",
      ],
      titleColor: "#fff",
    },
    {
      title: "Our Value",
      content: [
        "At Nuxalle, we are committed to delivering the results you deserve. As a result-oriented team, our most important question is, What works?",
        "We either know what works, or we figure it out. We've done it time and again, steadily achieving the outcomes our clients need.",
        "With Nuxalle, you can trust that we will do whatever it takes to deliver the best results.",
      ],
      titleColor: "#fff",
    },
  ];

  return (
    <div
      className="flex justify-center items-center  "
      style={{
        background: "#1A1A1A",
        color: "#fff",
        fontSize: "16px",
        padding: "100px 0",
      }}
    >
      <div className="container ">
        <Text_Card content={content} />
      </div>
    </div>
  );
};

export default Section3;
