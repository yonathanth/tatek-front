"use client";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faPhoneAlt,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import NeonLine from "./NeonLine";
import React from "react";

const Branches = () => {
  const branches = [
    {
      name: "Tatek Gym Tirufat",
      address: "Tirufat, Hawassa, Ethiopia",
      map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.5!2d38.4763!3d7.0621!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwMDMnNDMuNiJOIDM4wrAyOCczNC43IkU!5e0!3m2!1sen!2set!4v1234567890!5m2!1sen!2set",
    },
  ];

  return (
    <section className="bg-black text-white pb-12 px-8 sm:px-6 lg:px-[7rem] mb-12 md:mb-24 font-jost">
      <div className="container mx-auto  max-w-7xl">
        {/* Heading Section - Side by side */}
        <div className="flex flex-col  lg:flex-row items-start justify-between gap-6 mb-12 md:mb-24">
          <div className="lg:w-1/2">
            <h2 className="text-3xl leading-snug md:text-4xl font-bold text-wrap">
              Find Your Nearest <br /> Tatek Gym
            </h2>
          </div>
          <div className="lg:w-1/2">
            <div className="flex  sm:justify-end items-center mb-3">
              <FontAwesomeIcon
                icon={faEnvelope}
                className="text-customBlue text-2xl mr-3"
              />
              <p className="text-gray-200 text-base sm:text-xl">
                info@tatekgym.com
              </p>
            </div>
            <div className="flex sm:justify-end items-center">
              <FontAwesomeIcon
                icon={faPhoneAlt}
                className="text-customBlue text-2xl mr-3"
              />
              <p className="text-gray-200 text-base sm:text-xl">0911234567</p>
            </div>
          </div>
        </div>

        {/* Red Divider */}
        <NeonLine />

        {/* Single Branch - Text on Left, Map on Right */}
        <div className="mt-12 flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Side - Branch Info */}
          <div className="lg:w-1/2 space-y-6">
            <h3 className="text-customBlue text-2xl font-bold mb-4">
              {branches[0].name}
            </h3>
            
            <div className="flex items-start space-x-4">
              <div className="bg-customBlue p-3 rounded-full flex-shrink-0">
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  className="text-black text-xl"
                />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Address</h4>
                <p className="text-gray-400">{branches[0].address}</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-customBlue p-3 rounded-full flex-shrink-0">
                <FontAwesomeIcon
                  icon={faPhoneAlt}
                  className="text-black text-xl"
                />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Phone</h4>
                <p className="text-gray-400">0911234567</p>
              </div>
            </div>

            <div className="flex items-start space-x-4">
              <div className="bg-customBlue p-3 rounded-full flex-shrink-0">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-black text-xl"
                />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-1">Email</h4>
                <p className="text-gray-400">info@tatekgym.com</p>
              </div>
            </div>
          </div>

          {/* Right Side - Map */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-[#1a1a1a] rounded-lg overflow-hidden h-[400px]">
              <iframe
                src={branches[0].map}
                className="w-full h-full"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Branches;
