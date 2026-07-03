import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

interface ServiceCardProps {
  title: string;
  price: string;
  benefits: string[];
  isPremium?: boolean;
  isPerDay?: boolean;
  onClick: () => void;
  className?: string;
  isFromAdmin: boolean;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  isFromAdmin,
  title,
  price,
  benefits = [],
  isPremium,
  isPerDay,
  onClick,
  className = "",
}) => {
  return (
    <div
      className={`p-8 rounded-lg shadow-lg space-y-6 border-2 transition-all duration-300 transform hover:scale-105 hover:border-customBlue h-[29rem] w-[20rem] flex flex-col justify-between ${
        isPremium
          ? "bg-gradient-to-r from-customBlue to-[#b8e600] text-black border-customBlue"
          : "bg-gray-800 text-white border-gray-700"
      } ${className}`}
    >
      <div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p
          className={`text-4xl font-bold mb-6 ${
            isPremium ? "text-black" : "text-customBlue"
          }`}
        >
          {price}
        </p>
        <div className="space-y-4">
          {Array.isArray(benefits) &&
            benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-3 text-left">
                <FontAwesomeIcon
                  icon={faCheck}
                  className={`w-5 h-5 mt-1 flex-shrink-0 ${
                    isPremium ? "text-black" : "text-customBlue"
                  }`}
                />
                <p
                  className={`text-sm ${
                    isPremium ? "text-black" : "text-gray-300"
                  }`}
                >
                  {benefit}
                </p>
              </div>
            ))}
        </div>
      </div>
      {!isFromAdmin && (
        <button
          onClick={onClick}
          className={`w-full py-3 font-bold rounded transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            isPremium
              ? "bg-black text-white hover:bg-gray-800"
              : "bg-customBlue text-black hover:bg-[#b8e600]"
          }`}
        >
          {isPerDay ? "In Person" : "Join Now"}
        </button>
      )}
    </div>
  );
};

export default ServiceCard;
