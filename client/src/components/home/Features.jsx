import {
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
} from "react-icons/fi";

const Features = () => {
  const featuresData = [
    {
      id: 1,
      icon: <FiTruck />,
      title: "Free Shipping",
      description: "On orders above ₹999",
    },

    {
      id: 2,
      icon: <FiShield />,
      title: "Secure Payment",
      description: "100% secure & trusted",
    },

    {
      id: 3,
      icon: <FiRefreshCw />,
      title: "Easy Returns",
      description: "7 days return policy",
    },

    {
      id: 4,
      icon: <FiHeadphones />,
      title: "24/7 Support",
      description: "We’re here to help",
    },
  ];

  return (
    <section className="bg-white py-12 border-y border-[#EFE5E5]">

      <div className="max-w-[1400px] mx-auto px-5">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {featuresData.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-5 p-5 rounded-2xl hover:shadow-md transition duration-300"
            >

              {/* Icon */}
              <div className="w-16 h-16 rounded-full bg-[#FCEBEC] flex items-center justify-center text-[#E9899E] text-3xl shrink-0">
                {item.icon}
              </div>

              {/* Text */}
              <div>
                <h3 className="text-lg font-semibold text-[#222]">
                  {item.title}
                </h3>

                <p className="text-gray-500 text-sm mt-1">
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

export default Features;