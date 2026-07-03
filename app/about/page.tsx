"use client";

import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import aboutUsHero from "../../public/images/about.jpeg";
import ourPhilo from "../../public/new-images/group run with the owner.jpg";
import trainers from "../../public/new-images/another group run with the ownder.jpg";
import { motion } from "framer-motion";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "@/components/muscle/Header";
import Footer from "@/components/muscle/Footer";

import Link from "next/link";
import Staff from "@/components/muscle/ourStaff";
import React from "react";


const AboutUsPage = () => {
   // Use the correct hook

  const [isJumping, setIsJumping] = useState(true);
  const nextSectionRef = useRef<HTMLDivElement | null>(null);
  const scrollToNextSection = () => {
    if (nextSectionRef.current) {
      nextSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };
  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    if (isJumping) {
      timeoutId = setTimeout(() => {
        setIsJumping(false);
      }, 1200);
    } else {
      timeoutId = setTimeout(() => {
        setIsJumping(true);
      }, 3000);
    }
    return () => clearTimeout(timeoutId);
  }, [isJumping]);
  return (
    <>
      <Header />
      <div className="bg-black text-white scroll-container relative">
        {/* Neon Line - Connected and fixed */}
        <motion.div
          className="absolute top-0 left-[50%] h-full w-1 bg-customBlue neon-glow hidden lg:block"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 1, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        ></motion.div>

        {/* Hero Section */}
        <div
          className=" relative w-full h-[100vh] bg-fixed bg-center bg-cover"
          style={{
            backgroundImage: `url(${aboutUsHero.src})`,
            backgroundAttachment: "fixed",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col   items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl font-bold text-white "
            >
              {"About Us"}
            </motion.h1>
            <div className="flex justify-center pt-4">
              <motion.div
                onClick={scrollToNextSection}
                className="bottom-4 justify-center border border-white rounded-full p-4 cursor-pointer text-white"
                whileHover={{ scale: 1.1 }} // Hover effect for smoother interaction
                whileTap={{ scale: 0.9 }} // Tap effect for feedback
                animate={isJumping ? { y: [0, -10, 0] } : {}}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                  repeat: isJumping ? 1 : 0, // Jump twice
                }}
              >
                <FontAwesomeIcon
                  icon={faArrowUp}
                  className="text-white text-xl"
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Section 1 - About MUSCLE FITNESS */}
        <section
          className="scroll-section sm:px-[5rem] md:px-[9rem] sm:pt-2 md:pt-20"
          ref={nextSectionRef}
        >
          <section className="flex flex-col md:flex-row items-center pt-12 gap-20">
            <div className="md:w-1/2 px-6">
              <div className="relative">
                <motion.h2
                  className="text-[7rem] font-bold text-gray-800 tracking-tight"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.8, x: 0 }}
                  transition={{ duration: 1 }}
                >
                  {"01"}
                </motion.h2>
                <motion.h2
                  className="absolute top-1/2 left-0 text-2xl font-semibold mb-6 text-customBlue transform -translate-y-1/2"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  {"About Tatek Gym"}
                </motion.h2>
              </div>

              <motion.p
                className="text-base leading-relaxed text-gray-400 mt-[-1.5rem]"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {"Tatek Gym is dedicated to fostering a supportive environment where individuals of all fitness levels can thrive. Our gym offers state-of-the-art equipment and expert trainers who are passionate about helping you achieve your fitness goals."}
              </motion.p>
            </div>

            <motion.div
              className="w-full lg:w-1/2 relative md:h-80 h-60 lg:h-60 "
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Image
                src={aboutUsHero}
                alt="About MUSCLE FITNESS"
                objectFit="cover"
                className="rounded-lg"
                layout="fill"
              />
            </motion.div>
          </section>

          {/* Section 2 - Our Philosophy */}
          <section
            id="our-philosophy"
            className="scroll-section flex flex-col-reverse md:flex-row items-center py-14 gap-20"
          >
            <motion.div
              className="w-full lg:w-1/2 relative md:h-80 h-60 lg:h-60"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Image
                src={aboutUsHero}
                alt="Our Philosophy"
                layout="fill"
                objectFit="cover"
                className="rounded-lg"
              />
            </motion.div>

            <div className="md:w-1/2 px-6">
              <div className="relative">
                <motion.h2
                  className="text-[7rem] font-bold text-gray-800 tracking-tight"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.8 }}
                  transition={{ duration: 1 }}
                >
                  {"02"}
                </motion.h2>
                <motion.h2
                  className="text-2xl font-semibold mb-6 text-customBlue absolute top-1/2 left-0 transform -translate-y-1/2"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  {"Our Philosophy"}
                </motion.h2>
              </div>
              <motion.p
                className="text-base leading-relaxed text-gray-400 mt-[-1.5rem]"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {"At Tatek Gym, we believe in a holistic approach to health and wellness. Fitness isn't just about physical strength — it's about building mental resilience, confidence, and overall well-being."}
              </motion.p>
            </div>
          </section>

          {/* Section 3 - Our Facilities & Trainers */}
          <section
            id="our-Facilities"
            className="scroll-section flex flex-col md:flex-row items-center pb-40  gap-20"
          >
            <div className="md:w-1/2 sm:w-full sm:px-0 px-6">
              <div className="relative">
                <motion.h2
                  className="text-[7rem] font-bold text-gray-800 tracking-tight"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 0.8 }}
                  transition={{ duration: 1 }}
                >
                  {"03"}
                </motion.h2>
                <motion.h2
                  className="text-2xl font-semibold mb-6 text-customBlue absolute top-1/2 left-0 transform -translate-y-1/2"
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  {"Our Facilities & Trainers"}
                </motion.h2>
              </div>
              <motion.p
                className="text-base leading-relaxed text-gray-400 mt-[-1.5rem]"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                {"Tatek Gym is equipped with the latest fitness technology and an inspiring space designed for every fitness level. Our experienced trainers are here to support your growth, offering personalized guidance to help you maximize your potential."}
              </motion.p>
            </div>

            <motion.div
              className="w-full lg:w-1/2 relative md:h-80 h-60 lg:h-60"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <Image
                src={aboutUsHero}
                alt="Our Facilities"
                objectFit="cover"
                className="rounded-lg"
                layout="fill"
              />
            </motion.div>
          </section>
        </section>
      </div>
      {/* Join Us Section */}

      <section className="mx-auto text-center pb-10">
        <Link href="/register">
          <button className="bg-customBlue text-black py-3 px-8 rounded font-bold hover:bg-[#b8e600] transition-colors text-xl">
            {"Join Tatek Gym now"}
          </button>
        </Link>
      </section>
      <div id="our-Team">
        <Staff />
      </div>

      <Footer />
    </>
  );
};

export default AboutUsPage;
