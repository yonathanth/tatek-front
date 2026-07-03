"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMapMarkerAlt,
  faPhoneAlt,
  faEnvelope,
} from "@fortawesome/free-solid-svg-icons";

// Components
import Header from "@/components/muscle/Header";
import Footer from "@/components/muscle/Footer";


const Contact = () => {
  return (
    <>
      <Header />

      {/* Contact Us Section */}
      <section className="min-h-screen py-36 flex flex-col items-center justify-center bg-black text-white">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-4">{"Contact Us"}</h2>
          <p className="text-gray-400 max-w-3xl mx-5">{"Get in touch with us. We're here to help you on your fitness journey."}</p>
        </div>

        <div className="flex flex-wrap justify-center items-start w-full max-w-7xl px-6 gap-12">
          {/* Contact Information */}
          <div className="flex flex-col justify-center items-start p-8 space-y-10">
            <div id="address" className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full">
                <FontAwesomeIcon
                  icon={faMapMarkerAlt}
                  className="w-6 h-6 text-gray-800"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-customBlue">
                  {"Address"}
                </h3>
                <p className="text-white">
                  Tirufat, Hawassa, Ethiopia
                </p>
              </div>
            </div>

            <div id="phone" className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full">
                <FontAwesomeIcon
                  icon={faPhoneAlt}
                  className="w-6 h-6 text-gray-800"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-customBlue">
                  {"Phone"}
                </h3>
                <p className="text-white">+251 XX XXX XXXX</p>
              </div>
            </div>

            <div id="email" className="flex items-center space-x-4">
              <div className="bg-white p-3 rounded-full">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="w-6 h-6 text-gray-800"
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-customBlue">
                  {"Email"}
                </h3>
                <p className="text-white">info@tatekgym.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Contact;
