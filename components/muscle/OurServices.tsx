"use client";
import React from "react";
import Link from "next/link";
import ServiceCard from "./ServiceCard";
import Service3 from "../../public/new-images/the owner doing pose.jpg";
import Service1 from "../../public/new-images/group run with the owner.jpg";
import Service2 from "../../public/new-images/another group run with the ownder.jpg";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";


const services = [
  {
    key: "weightLifting",
    title: "Weight Lifting",
    description: "Build strength and muscle with our comprehensive weight training programs.",
    icon: "dumbbell",
    imageSrc: Service1,
  },
  {
    key: "aerobics",
    title: "Aerobics",
    description: "High-energy cardio workouts to boost your endurance and burn calories.",
    icon: "running",
    imageSrc: Service2,
  },
  {
    key: "personalTraining",
    title: "Personal Training",
    description: "One-on-one coaching tailored to your fitness goals and needs.",
    icon: "user",
    imageSrc: Service3,
  },
];

const OurServices = () => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  

  return (
    <motion.section
      ref={ref}
      id="services"
      className="py-16 bg-black text-white px-4 sm:px-8 md:px-16 lg:px-[9rem] font-jost"
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
    >
      <div className="container mx-auto max-w-7xl">
        <Link href="/services">
          <h2 className="text-4xl sm:text-6xl font-bold text-[#CCFF00] mb-4">
            {"Our Services"}
          </h2>
        </Link>
        <p className="text-sm text-gray-300 mb-12 max-w-sm">
          {"Services"}{" "}
          {/* here we need to add an approproate description*/}
        </p>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
        >
          {services.map((service, index) => (
            <div className="w-full sm:w-auto p-4 sm:p-0" key={index}>
              {/* Link the service images to /services */}
              <Link href="/services">
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  imageSrc={service.imageSrc}
                />
              </Link>
            </div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default OurServices;
