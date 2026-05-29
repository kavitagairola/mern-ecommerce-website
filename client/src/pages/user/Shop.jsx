import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { FiHeart, FiShoppingBag } from "react-icons/fi";
import { products } from "../../data/products";
import { Link } from "react-router-dom";


const Shop = () => {
  return (
    <div className="bg-[#FFF9F9] min-h-screen">

      <Navbar />
      
      

      {/* Page Header */}
      <section className="bg-[#FCEBEC] pt-28 pb-20 md:pt-32 md:pb-24">

        <div className="max-w-[1400px] mx-auto px-5 text-center">

          <p className="uppercase tracking-[4px] text-[#E9899E] text-sm font-semibold mb-4">
            Fashion Collection
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-[#222] mb-4">
            Shop Our Collection
          </h1>

          <p className="text-gray-600 text-lg max-w-[700px] mx-auto">
            Explore premium women’s fashion designed
            for elegance, comfort, and confidence.
          </p>

        </div>
      </section>

      {/* Main Layout */}
      <section className="py-12 md:py-16">

        <div className="max-w-[1400px] mx-auto px-5 grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-10">

          {/* Sidebar */}
          <div className="bg-white rounded-[30px] p-8 shadow-sm h-fit">

            <h2 className="text-2xl font-bold text-[#222] mb-8">
              Filters
            </h2>

            {/* Categories */}
            <div className="mb-10">

              <h3 className="font-semibold text-lg mb-4 text-[#222]">
                Categories
              </h3>

              <div className="flex flex-col gap-3 text-gray-600">

                <label>
                  <input type="checkbox" className="mr-2" />
                  Dresses
                </label>

                <label>
                  <input type="checkbox" className="mr-2" />
                  Kurtis
                </label>

                <label>
                  <input type="checkbox" className="mr-2" />
                  Western Wear
                </label>

                <label>
                  <input type="checkbox" className="mr-2" />
                  Party Wear
                </label>

              </div>

            </div>

            {/* Price */}
            <div>

              <h3 className="font-semibold text-lg mb-4 text-[#222]">
                Price Range
              </h3>

              <input
                type="range"
                className="w-full accent-[#E9899E]"
              />

            </div>

          </div>

          {/* Products Side */}
          <div>

            {/* Top Bar */}
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">

              <input
                type="text"
                placeholder="Search products..."
                className="bg-white border border-[#EFE5E5] px-5 py-4 rounded-xl outline-none w-full md:w-[350px]"
              />

              <select className="bg-white border border-[#EFE5E5] px-5 py-4 rounded-xl outline-none">
                <option>Sort By</option>
                <option>Price Low to High</option>
                <option>Price High to Low</option>
                <option>Newest</option>
              </select>

            </div>

            {/* Products Placeholder */}
           <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-8">

  {products.map((item) => (
   <Link
  to={`/product/${item.id}`}
  key={item.id}
  className="group bg-white rounded-[30px] overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-transparent hover:border-[#F3D3D8]"
>

      <div className="relative bg-[#FCEBEC] p-8 h-[320px] flex justify-center items-center">

        <span className="absolute top-4 left-4 bg-[#E9899E] text-white text-xs px-4 py-2 rounded-full">
          SALE
        </span>

        <button className="absolute top-4 right-4 bg-white w-10 h-10 rounded-full flex items-center justify-center shadow hover:text-[#E9899E] hover:scale-110 transition duration-300">
          <FiHeart />
        </button>

        <img
          src={item.image}
          alt={item.title}
          className="w-[180px] object-contain group-hover:scale-110 transition-all duration-500"
        />

      </div>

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

        <button className="w-full bg-[#E9899E] hover:bg-[#d87086] hover:scale-[1.02] transition-all duration-300 text-white py-3 rounded-xl flex justify-center items-center gap-2 font-medium shadow-md">

          <FiShoppingBag />
          Add To Cart

        </button>

      </div>

    </Link>
  ))}
</div>

          </div>

        </div>
      </section>

      <Footer />

    </div>
  );
};

export default Shop;