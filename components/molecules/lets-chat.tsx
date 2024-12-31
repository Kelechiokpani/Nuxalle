"use client";
import React from "react";
import Button from "../atoms/button";
import { useRouter } from "nextjs-toploader/app";
import { motion } from "framer-motion";

function LetsChat() {
  const router = useRouter();
  return (
    <div className="container">
      <div className=" bg-gradient-to-br from-[#0E4687] via-dark to-[#0E4687] text-white rounded-xl text-center px-4 py-16 md:py-20 md:leading-10 space-y-6">
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className=" text-3xl md:text-6xl font-bold"
          >
            Let&apos;s Chat About Your <br /> Next Big Idea
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className=" my-3 text-xs md:text-sm text-[#B0B0B0]"
          >
            Schedule a quick call with our team and let&apos;s push your idea
            forward!
          </motion.p>
        </div>

        <Button
          label="Book a call"
          onClick={() => router.push("/book-an-appointment")}
        />
      </div>
    </div>
  );
}

export default LetsChat;
