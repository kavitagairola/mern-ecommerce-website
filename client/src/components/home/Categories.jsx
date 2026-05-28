import dress from "../../assets/images/dress.png";
import kurti from "../../assets/images/kurti.png";
import western from "../../assets/images/western.png";
import ethnic from "../../assets/images/ethnic.avif";
import partywear from "../../assets/images/partywear.avif";
import tops from "../../assets/images/tops.avif";

const Categories = () => {
  const categories = [
    {
      id: 1,
      title: "Party Wear",
      image:dress,
    },
    {
      id: 2,
      title: "Casual Dresses",
      image: kurti,
    },
    {
      id: 3,
      title: "Ethnic Wear",
      image: western,
    },
    {
      id: 4,
      title: "Western Wear",
      image: ethnic,
    },
    {
      id: 5,
      title: "Office Wear",
      image: partywear,
    },
    {
      id: 6,
      title: "Summer Collection",
      image: tops,
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1400px] mx-auto px-5">
        
        {/* Heading */}
        <div className="text-center mb-12">
          <p className="uppercase tracking-[4px] text-[#E9899E] text-sm font-semibold mb-3">
            Browse Categories
          </p>

          <h2 className="text-3xl md:text-5xl font-bold text-[#1F1F1F]">
            Shop By Category
          </h2>

          <div className="w-24 h-[3px] bg-[#E9899E] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((item) => (
            <div
              key={item.id}
              className="group cursor-pointer text-center"
            >
              <div className="bg-[#FFF5F6] rounded-full overflow-hidden border border-[#F4DADB] hover:shadow-xl transition duration-300">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[220px] object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="mt-4 text-lg font-semibold text-[#1F1F1F]">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;