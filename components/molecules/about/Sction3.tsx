import Text_Card from "@/components/molecules/Text-card";

const Section3 = () => {
  const content = [
    {
      title: "Our Mission",
      content: [
        "We are on a mission to empower businesses, organizations, and individuals to achieve their full potential with the foremost technologies and strategies.",
        "We aim  to Invent the future through revolutionary products and solutions that help the businesses of today, become the businesses of tomorrow.",
      ],
      titleColor: "#fff",
    },
    {
      title: "Our Value",
      content: [
        <p key={1}>
          At <span className="text-primary">Nuxalle</span>, we are committed to
          delivering the results you deserve. As a result-oriented team, our
          most important question is, What works? Every time we&apos;ve asked
          that question, we&apos;ve found the answer.
        </p>,
        "And that's why we are your best option. We either know what works, or we figure it out. We've done it time and again, steadily achieving the outcomes our clients need. No one does it better than us.",
        <p key={2}>
          With <span className="text-primary">Nuxalle</span>, you can trust that
          we will do whatever it takes to deliver the best results.
        </p>,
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
