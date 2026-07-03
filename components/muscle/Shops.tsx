import Image from "next/image";
import Link from "next/link";
import shopItem1 from "../../public/images/shop_item2.png";
import shopItem2 from "../../public/images/shop_item1.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowRight } from "@fortawesome/free-solid-svg-icons";
import NeonLine from "./NeonLine";


const Shop = () => {
  

  return (
    <section
      className="bg-black text-white pt-40 py-16 px-4 sm:px-8 md:px-16 lg:px-[9rem] font-jost"
      id="shop"
    >
      <div className="flex flex-col md:flex-row md:space-x-16 justify-center">
        {/* First column */}
        <div className="flex flex-col justify-between mb-8 md:mb-0">
          <div className="container mx-auto">
            {/* Link the Shop header */}
            <Link href="/Shop">
              <h2 className="text-6xl font-bold mb-4 text-[#871818]">
                {"Shop"} {/* Use translated title */}
              </h2>
            </Link>
            <p className="mb-12 text-gray-300 max-w-sm text-sm font-thin">
              {"Discover our premium fitness products and accessories at unbeatable prices."} {/* Use translated subtext */}
            </p>
          </div>

          {/* Shop Item 1 */}
          <Link
            href="/Shop"
            className="relative mt-6 transition-transform transform hover:scale-105 hover:border-2 hover:border-none"
          >
            <div>
              <Image
                src={shopItem1}
                alt={"Kings Gym Belt"}
                className="rounded-lg w-full md:w-[35rem] h-auto md:h-[245.59px]"
              />
              <div className="absolute bottom-4 left-4 flex justify-between items-center w-[95%]">
                <div className="flex items-baseline space-x-1">
                  <p className="text-white text-lg font-bold">
                    {"900 Birr"}
                  </p>
                  <p className="font-thin text-sm text-white">
                    {"Explore more"}
                  </p>{" "}
                  {/* Use translated CTA button */}
                </div>
                <span className="button-custom text-sm text-[#871818] border border-solid border-[#871818] rounded-md px-3 py-1">
                  {"Explore more"}
                </span>
              </div>
            </div>
          </Link>
        </div>

        {/* Second column */}
        <div className="flex flex-col justify-between">
          {/* Shop Item 2 */}
          <Link href="/Shop">
            <div className="relative transition-transform transform hover:scale-105 hover:border-2 hover:border-none">
              <Image
                src={shopItem2}
                alt={"Water Bottle"}
                className="rounded-tl-[6px] rounded-tr-[111px] rounded-br-[6px] rounded-bl-[6px] w-full md:w-[22rem]"
              />
              <div className="absolute bottom-4 left-4 flex space-x-4">
                <p className="text-red-500 line-through text-lg font-bold">
                  {"300 Birr"}
                </p>
                <p className="text-white text-lg font-bold">
                  {"150 Birr"}
                </p>
              </div>
            </div>
          </Link>

          {/* New Arrival and Discount */}
          <div className="flex justify-between mt-4">
            <p className="text-2xl text-white">{"New Arrival"}</p>{" "}
            {/* Use translated badge */}
            <p className="text-sm text-gray-400 font-thin">
              {"50% Discount for the first 10 sales"}{" "}
              {/* Use translated discount text */}
            </p>
          </div>
        </div>
      </div>

      <NeonLine />
    </section>
  );
};

export default Shop;
