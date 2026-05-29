import {
  FiHeart,
  FiShoppingBag,
} from "react-icons/fi";

import product1 from "../../assets/images/products/product1.avif";
import product2 from "../../assets/images/products/product2.avif";
import product3 from "../../assets/images/products/product3.avif";
import product4 from "../../assets/images/products/product4.avif";
import product5 from "../../assets/images/products/product5.avif";
import product6 from "../../assets/images/products/product6.avif";
import product7 from "../../assets/images/products/product7.avif";

const FeaturedProducts = () => {
  const products = [
    {
      id: 1,
      image: product1,
      title: "Elegant Pink Dress",
      price: 1499,
      oldPrice: 2199,
    },

    {
      id: 2,
      image: product2,
      title: "Designer Kurti Set",
      price: 1299,
      oldPrice: 1899,
    },

    {
      id: 3,
      image: product3,
      title: "Western Stylish Wear",
      price: 1799,
      oldPrice: 2499,
    },

    {
      id: 4,
      image: product4,
      title: "Party Wear Outfit",
      price: 1999,
      oldPrice: 2699,
    },

    {
      id: 5,
      image: product5,
      title: "Premium Top",
      price: 999,
      oldPrice: 1499,
    },

    {
      id: 6,
      image: product6,
      title: "Fashionable Ethnic",
      price: 1599,
      oldPrice: 2299,
    },

    {
      id: 7,
      image: product7,
      title: "Luxury Dress",
      price: 1899,
      oldPrice: 2599,
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-[1400px] mx-auto px-5">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-[#E9899E] text-sm font-semibold mb-3">
            Featured Collection
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#222]">
            Featured Products
          </h2>

        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">

          {products.map((item) => (
            <div
              key={item.id}
className="group bg-[#FFF9F9] rounded-[30px] overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 flex flex-col h-full border border-transparent hover:border-[#F3D3D8]"            >

              {/* Product Image */}
              <div className="relative bg-[#FCEBEC] p-8 h-[320px] flex justify-center items-center">

                {/* Discount Badge */}
                <span className="absolute top-4 left-4 bg-[#E9899E] text-white text-xs px-4 py-2 rounded-full">
                  SALE
                </span>

                {/* Wishlist */}
<button className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow hover:text-[#E9899E] hover:scale-110 transition duration-300">                  <FiHeart />
                </button>

               <img
  src={item.image}
  alt={item.title}
className="w-[180px] md:w-[200px] lg:w-[220px] object-contain group-hover:scale-110 transition-all duration-500"/>

              </div>

              {/* Content */}
              <div className="p-6">

                <h3 className="text-lg font-semibold text-[#222] mb-3">
                  {item.title}
                </h3>

                <div className="flex items-center gap-3 mb-5">

                  <span className="text-[#E9899E] font-bold text-xl">
                    ₹{item.price}
                  </span>

                  <span className="line-through text-gray-400">
                    ₹{item.oldPrice}
                  </span>

                </div>

                <button className="w-full bg-[#E9899E] hover:bg-[#d87086] hover:scale-[1.02] transition-all duration-300 text-white py-3 rounded-xl flex justify-center items-center gap-2 font-medium mt-auto shadow-md">

                  <FiShoppingBag />
                  Add To Cart

                </button>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FeaturedProducts;