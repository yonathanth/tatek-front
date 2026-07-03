"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faInstagram,
  faLinkedin,
  faFacebook,
  faYoutube,
  faTiktok,
  faTelegram,
} from "@fortawesome/free-brands-svg-icons";
import React, { useState } from "react";
import Image from "next/image";
import logo from "../../public/images/logo (2).svg";

import Link from "next/link";
import TermsAndConditionsModal from "./TermsAndConditionsModal";

const Footer: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  

  return (
    <footer className="bg-customBlue text-black py-10 font-jost">
      <div className="container mx-auto items-center px-4 sm:px-6 md:px-10 max-w-screen-2xl">
        <div className="flex flex-col md:flex-row md:justify-between ">
          <div className="mb-8 md:mb-0">
            <h1 className="text-3xl sm:text-4xl font-black uppercase italic tracking-tighter">TATEK GYM</h1>
          </div>
          <div className="flex flex-wrap sm:justify-center md:justify-between gap-16 text-xs md:text-sm lg:text-sm">
            <div>
              <h2 className="font-bold">{"Support"}</h2>
              <ul className="mt-6 space-y-2">
                <li className="cursor-pointer">
                  <Link href="/contact#address" className="hover:underline">
                    {"Address"}
                  </Link>
                </li>
                <li className="cursor-pointer">
                  <Link href="/contact#phone" className="hover:underline">
                    {"Phone"}
                  </Link>
                </li>
                <li className="cursor-pointer">
                  <Link href="/contact#email" className="hover:underline">
                    {"Email"}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-bold">{"Company"}</h2>
              <ul className="mt-6 space-y-2">
                <li className="cursor-pointer">
                  <Link href="/about" className="hover:underline">
                    {"About"}
                  </Link>
                </li>
                <li className="cursor-pointer">
                  <Link
                    href="/about#our-philosophy"
                    className="hover:underline"
                  >
                    {"Philosophy"}
                  </Link>
                </li>
                <li className="cursor-pointer">
                  <Link
                    href="/about#our-Facilities"
                    className="hover:underline"
                  >
                    {"Facilities"}
                  </Link>
                </li>
                <li className="cursor-pointer">
                  <Link href="/about#our-Team" className="hover:underline">
                    {"Team"}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h2 className="font-bold">{"Explore"}</h2>
              <ul className="mt-6 space-y-2">
                <li className="cursor-pointer">
                  <Link href="/services" className="hover:underline">
                    {"Services"}
                  </Link>
                </li>
              </ul>
              <div className="mt-6">
                <Link href="/admin/login" className="text-sm font-semibold hover:underline">
                  Staff
                </Link>
              </div>
            </div>
          </div>
        </div>
        <hr className="border-t border-black my-6 mt-20" />
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex space-x-4 order-2 md:order-1 mt-4 md:mt-0">
            <a
              href="https://www.instagram.com/tatekgym"
              aria-label="Instagram"
              target="_blank"
              className="transition-transform duration-200 hover:scale-110 text-black"
            >
              <FontAwesomeIcon icon={faInstagram} size="lg" />
            </a>
            <a
              href="https://www.tiktok.com/@tatekgym"
              aria-label="TikTok"
              target="_blank"
              className="transition-transform duration-200 hover:scale-110 text-black"
            >
              <FontAwesomeIcon icon={faTiktok} size="lg" />
            </a>
            <a
              href="https://www.facebook.com/tatekgym"
              aria-label="Facebook"
              target="_blank"
              className="transition-transform duration-200 hover:scale-110 text-black"
            >
              <FontAwesomeIcon icon={faFacebook} size="lg" />
            </a>
          </div>
          <div className="text-sm text-black text-center order-1 md:order-2">
            <p>&copy; 2026 TATEK GYM. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
