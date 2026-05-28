import { FiStar } from "react-icons/fi";

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Priya Sharma",
      role: "Fashion Lover",
      review:
        "Absolutely loved the quality of dresses. Fabric is premium and fitting is amazing!",
    },

    {
      id: 2,
      name: "Anjali Verma",
      role: "Regular Customer",
      review:
        "Beautiful collection and fast delivery. Totally loved the shopping experience.",
    },

    {
      id: 3,
      name: "Neha Kapoor",
      role: "Happy Buyer",
      review:
        "The designs are elegant and classy. Feels like premium fashion at affordable price.",
    },
  ];

  return (
    <section className="py-20 bg-white">

      <div className="max-w-[1400px] mx-auto px-5">

        {/* Heading */}
        <div className="text-center mb-16">

          <p className="uppercase tracking-[5px] text-[#E9899E] text-sm font-semibold mb-3">
            Customer Love
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold text-[#222]">
            What Our Customers Say
          </h2>

        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {reviews.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFF9F9] rounded-[35px] p-8 shadow-sm hover:shadow-xl transition duration-300"
            >

              {/* Stars */}
              <div className="flex gap-2 text-[#E9899E] text-xl mb-6">
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
                <FiStar />
              </div>

              {/* Review */}
              <p className="text-gray-600 leading-8 mb-8 text-lg">
                “{item.review}”
              </p>

              {/* User */}
              <div className="flex items-center gap-4">

                {/* Profile Circle */}
                <div className="w-16 h-16 rounded-full bg-[#FCEBEC] flex items-center justify-center text-[#E9899E] font-bold text-xl">
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4 className="font-semibold text-[#222] text-lg">
                    {item.name}
                  </h4>

                  <p className="text-gray-500 text-sm">
                    {item.role}
                  </p>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;