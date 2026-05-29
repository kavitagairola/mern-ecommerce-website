import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import { useContext, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../../data/products";
import { CartContext } from "../../context/CartContext";

const ProductDetails = () => {
    const { addToCart } = useContext(CartContext);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");

  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <div>Product not found</div>;
  }

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .slice(0, 4);

  return (
    <div className="bg-[#FFF9F9] min-h-screen">

      <Navbar />

      {/* Product Details */}
      <section className="max-w-[1400px] mx-auto px-5 pt-28 pb-20">

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">

          {/* Left Image */}
          <div className="bg-[#FCEBEC] rounded-[30px] p-8 lg:p-10 flex justify-center items-center min-h-[450px]">

            <img
              src={product.image}
              alt={product.title}
              className="w-[240px] md:w-[300px] lg:w-[360px] object-contain hover:scale-105 transition duration-500"
            />

          </div>

          {/* Right Content */}
          <div>

            <p className="uppercase tracking-[4px] text-[#E9899E] text-sm font-semibold mb-4">
              Premium Collection
            </p>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-[#222] mb-6 leading-tight">
              {product.title}
            </h1>

            <div className="flex items-center gap-4 mb-6">

              <span className="text-[#E9899E] text-3xl font-bold">
                ₹{product.price}
              </span>

              <span className="line-through text-gray-400 text-xl">
                ₹{product.oldPrice}
              </span>

            </div>

            <p className="text-gray-600 text-lg leading-8 mb-8">
              {product.description}
            </p>

            {/* Sizes */}
            <div className="mb-8">

              <h3 className="font-semibold text-[#222] mb-4">
                Select Size
              </h3>

              <div className="flex gap-4">

                {["S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-5 py-3 rounded-xl transition border ${
                      selectedSize === size
                        ? "bg-[#E9899E] text-white border-[#E9899E]"
                        : "border-[#EFE5E5] hover:bg-[#E9899E] hover:text-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}

              </div>

            </div>

            {/* Quantity */}
            <div className="mb-8">

              <h3 className="font-semibold text-[#222] mb-4">
                Quantity
              </h3>

              <div className="flex items-center gap-4">

                <button
                  onClick={() =>
                    setQuantity(quantity > 1 ? quantity - 1 : 1)
                  }
                  className="w-12 h-12 rounded-xl border border-[#EFE5E5] text-xl"
                >
                  -
                </button>

                <span className="text-xl font-semibold w-10 text-center">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 rounded-xl border border-[#EFE5E5] text-xl"
                >
                  +
                </button>

              </div>

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-5 mt-8">

              <button
  onClick={() =>
    addToCart({
      ...product,
      quantity,
      selectedSize,
    })
  }
  className="bg-[#E9899E] hover:bg-[#d87086] transition text-white px-10 py-4 rounded-xl font-semibold"
>
  Add To Cart
</button>

              <button className="border border-[#EFE5E5] px-8 py-4 rounded-xl">
                Wishlist
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* Related Products */}
      <section className="pb-20">

        <div className="max-w-[1400px] mx-auto px-5">

          <div className="text-center mb-12">

            <p className="uppercase tracking-[4px] text-[#E9899E] text-sm font-semibold mb-3">
              You May Also Like
            </p>

            <h2 className="text-3xl md:text-5xl font-bold text-[#222]">
              Related Products
            </h2>

          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-8">

            {relatedProducts.map((item) => (
              <Link
                to={`/product/${item.id}`}
                key={item.id}
                className="group bg-white rounded-[30px] overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-transparent hover:border-[#F3D3D8]"
              >

                <div className="bg-[#FCEBEC] p-8 h-[280px] flex justify-center items-center">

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

                  <div className="flex items-center gap-3">

                    <span className="text-[#E9899E] font-bold text-xl">
                      ₹{item.price}
                    </span>

                    <span className="line-through text-gray-400">
                      ₹{item.oldPrice}
                    </span>

                  </div>

                </div>

              </Link>
            ))}

          </div>

        </div>

      </section>

      <Footer />

    </div>
  );
};

export default ProductDetails;