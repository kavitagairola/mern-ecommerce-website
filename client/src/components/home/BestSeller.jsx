import { FiArrowRight } from "react-icons/fi";

import product1 from "../../assets/images/products/product1.avif";
import product2 from "../../assets/images/products/product2.avif";
import product3 from "../../assets/images/products/product3.avif";

const BestSeller = () => {
  const bestSellerData = [
    {
      id: 1,
      image: product1,
      title: "Luxury Pink Dress",
      description: "Elegant premium fashion for modern women.",
    },

    {
      id: 2,
      image: product2,
      title: "Designer Kurti Set",
      description: "Beautiful ethnic collection for every occasion.",
    },

    {
      id: 3,
      image: product3,
      title: "Premium Western Wear",
      description: "Trendy and stylish outfits for everyday glam.",
    },
  ];

  return (
    <section className="py-20 bg-[#FFF9F9]">

      <div className="max-w-[1400px] mx-auto px-5">

        {/* Heading */}
        <div className="flex justify-between items-end mb-14 flex-wrap gap-5">

          <div>
            <p className="uppercase tracking-[5px] text-[#E9899E] text-sm font-semibold mb-3">
              Most Loved Collection
            </p>

            <h2 className="text-4xl lg:text-5xl font-bold text-[#222]">
              Best Sellers
            </h2>
          </div>

          <button className="flex items-center gap-2 text-[#E9899E] font-semibold hover:gap-3 transition">
            View All
            <FiArrowRight />
          </button>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">

          {bestSellerData.map((item) => (
            <div
              key={item.id}
className="bg-white rounded-[35px] overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group border border-transparent hover:border-[#F3D3D8]"         >

              {/* Image */}
              <div className="bg-[#FCEBEC] h-[260px] md:h-[300px] lg:h-[320px] flex justify-center items-center p-8 overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-[220px] group-hover:scale-110 transition duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-8">

                <span className="inline-block bg-[#FCEBEC] text-[#E9899E] px-4 py-2 rounded-full text-sm mb-4">
                  Bestseller
                </span>

                <h3 className="text-2xl font-semibold text-[#222] mb-3">
                  {item.title}
                </h3>

                <p className="text-gray-500 leading-7">
                  {item.description}
                </p>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BestSeller;