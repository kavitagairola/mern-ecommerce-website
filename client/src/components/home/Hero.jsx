import hero1 from "../../assets/images/hero1.png";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
const Hero = () => {
  return (
    <section className="bg-[#FFF9F9] px-4 lg:px-8 py-6 max-w-[1500px] mx-auto">
      <div className="bg-[#FFF3F4] rounded-[30px] overflow-hidden">
<div className="grid lg:grid-cols-2 items-center min-h-[500px] md:min-h-[550px] lg:min-h-[620px]">
          {/* Left Side */}
          <div className="px-6 md:px-10 lg:px-20 py-10 md:py-14">
            <p className="uppercase tracking-[5px] text-[#E9899E] font-semibold text-sm mb-5">
              New Collection 2025
            </p>

            <h1 className="text-[48px] lg:text-[78px] leading-tight font-bold text-[#1F1F1F]">
              Elegant Style
            </h1>

            <h2 className="text-[48px] lg:text-[78px] italic font-bold text-[#E9899E] mb-8">
              For Every You
            </h2>

            <p className="text-gray-600 text-lg lg:text-[22px] leading-9 max-w-[600px] mb-8">
              Explore our premium collection of women’s fashion designed to make you look & feel beautiful.
            </p>

            <button className="bg-[#E9899E] hover:bg-[#db758c] transition text-white px-10 py-4 rounded-md text-lg font-semibold shadow-md">
              SHOP NOW →
            </button>
          </div>

          {/* Right Side */}
          {/* Right Side */}
{/* Right Side */}
<div className="relative flex justify-center items-center h-full">

  {/* Background Circle */}
  <div className="absolute w-[300px] h-[300px] lg:w-[480px] lg:h-[480px] rounded-full bg-[#F7E7E8]" />

  {/* Left Arrow */}
  <button className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md w-12 h-12 rounded-full items-center justify-center hover:scale-105 transition">
    <FiChevronLeft className="text-2xl text-[#555]" />
  </button>

  {/* Image */}
  <img
    src={hero1}
    alt="Fashion Model"
    className="relative z-10 w-[260px] lg:w-[420px] object-contain translate-y-[20px]"
  />

  {/* Right Arrow */}
  <button className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white shadow-md w-12 h-12 rounded-full items-center justify-center hover:scale-105 transition">
    <FiChevronRight className="text-2xl text-[#555]" />
  </button>

  {/* Dots */}
  <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
    <div className="w-3 h-3 rounded-full bg-[#E9899E]" />
    <div className="w-3 h-3 rounded-full bg-gray-300" />
    <div className="w-3 h-3 rounded-full bg-gray-300" />
  </div>

</div>

        </div>
      </div>
    </section>
  );
};

export default Hero;