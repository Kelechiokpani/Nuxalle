import React from "react";

function LetsChat() {
  return (
    <div className="container">
      <div className=" bg-gradient-to-br from-blue-900 via-black to-blue-900 text-white rounded-xl text-center px-4 py-16 md:py-20 md:leading-10">
        <h1 className=" text-3xl md:text-4xl font-bold">
          Let&apos;s Chat About Your Next Big Idea
        </h1>
        <p className=" my-3 text-xs md:text-sm">
          Schedule a quick call with our team and let&apos;s push your idea
          forward!
        </p>
        <button className="bg-primary text-sm rounded-sm p-3">
          Book a Call
        </button>
      </div>
    </div>
  );
}

export default LetsChat;
