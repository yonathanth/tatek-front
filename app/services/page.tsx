"use client";

import React, { useState, useRef, useEffect } from "react";
import ServiceCard from "./ServicesCards";
import servicesHero from "../../public/images/services.jpeg";
import { faArrowUp } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Header from "@/components/muscle/Header";
import Footer from "@/components/muscle/Footer";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { servicesApi, Service, ServiceStats } from "@/lib/api";

type TabName = string;

const Page = () => {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [services, setServices] = useState<Service[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<TabName>("");
  const [stats, setStats] = useState<ServiceStats | null>(null);

  // Fetch services and stats
  const fetchData = async () => {
    setIsLoading(true);
    try {
      // Fetch services first (required)
      const servicesResponse = await servicesApi.getAll({ limit: 100, isActive: true });
      setServices(servicesResponse.data);

      // Extract unique categories from services
      const uniqueCategories = Array.from(
        new Set(servicesResponse.data.map(service => service.category))
      );
      setCategories(uniqueCategories);
      
      // Set the first category as active
      if (uniqueCategories.length > 0 && !activeTab) {
        setActiveTab(uniqueCategories[0]);
      }

      // Try to fetch stats (optional, for displaying counts)
      try {
        const statsResponse = await servicesApi.getStats();
        setStats(statsResponse);
      } catch (statsError) {
        console.warn("Could not fetch stats, but services loaded successfully", statsError);
        // Stats are optional, so we don't fail the whole page
      }
    } catch (error) {
      console.error("Error fetching services:", error);
      setServices([]);
      setCategories([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter services by active category
  const filteredServices = services.filter(
    service => service.category === activeTab
  );

  const handleServiceClick = (serviceId: number) => {
    router.push(`/register?serviceId=${serviceId}`);
  };

  const nextSectionRef = useRef<HTMLDivElement | null>(null);

  const scrollToNextSection = () => {
    if (nextSectionRef.current) {
      nextSectionRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const [isJumping, setIsJumping] = useState(true);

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

  // Format category name for display
  const formatCategoryName = (category: string) => {
    return category
      .split('_')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return isLoading ? (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <div className="text-2xl">Loading...</div>
    </div>
  ) : (
    <>
      <Header />
      <div className="bg-black text-white space-y-6">
        <div
          className="relative w-full h-[100vh] bg-fixed bg-center bg-cover"
          style={{ backgroundImage: `url(${servicesHero.src})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center">
            <motion.h1
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-6xl font-bold text-white"
            >
              Services
            </motion.h1>
            <div className="flex justify-center pt-4">
              <motion.div
                onClick={scrollToNextSection}
                className="bottom-4 justify-center border border-white rounded-full p-4 cursor-pointer text-white"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                animate={isJumping ? { y: [0, -10, 0] } : {}}
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                  repeat: isJumping ? 1 : 0,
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
      </div>

      <div
        ref={nextSectionRef}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
      >
        {categories.length > 0 && (
          <>
            <div className="bg-gray-800 rounded-2xl w-fit flex flex-wrap justify-center p-2 mx-auto space-x-4 mb-8 border-solid border">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-4 py-2 font-bold rounded transition-colors ${
                    activeTab === category
                      ? "text-customBlue bg-gray-900"
                      : "text-gray-400 bg-gray-800 hover:text-white"
                  }`}
                >
                  {formatCategoryName(category)}
                </button>
              ))}
            </div>

            {stats && (
              <div className="text-center text-gray-400 mb-8">
                <p>
                  {stats.byCategory.find(cat => cat.category === activeTab)?.count || 0} service
                  {(stats.byCategory.find(cat => cat.category === activeTab)?.count || 0) !== 1 ? 's' : ''} available
                </p>
              </div>
            )}

            <div className="flex flex-wrap gap-6 justify-center mt-8">
              {filteredServices.length > 0 ? (
                filteredServices.map((service) => (
                  <ServiceCard
                    key={service.id}
                    title={service.name}
                    isFromAdmin={false}
                    price={`ETB ${service.price.toLocaleString()}`}
                    benefits={service.description ? [service.description] : []}
                    isPremium={false}
                    onClick={() => handleServiceClick(service.id)}
                  />
                ))
              ) : (
                <div className="text-center text-gray-400 py-12">
                  <p className="text-xl">No services available in this category</p>
                </div>
              )}
            </div>
          </>
        )}

        {categories.length === 0 && !isLoading && (
          <div className="text-center text-gray-400 py-12">
            <p className="text-xl">No services available at the moment</p>
          </div>
        )}
      </div>

      <Footer />
    </>
  );
};

export default Page;
