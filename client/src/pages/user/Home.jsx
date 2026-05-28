import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/home/Hero";
import Features from "../../components/home/Features";
import Categories from "../../components/home/Categories";
import FeaturedProducts from "../../components/home/FeaturedProducts";
import BestSeller from "../../components/home/BestSeller";
import Testimonials from "../../components/home/Testimonials";
import Newsletter from "../../components/home/Newsletter";
import Footer from "../../components/layout/Footer";
const Home = () => {
  return (
    <div className="bg-[#FFF9F9] min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <Categories/>
      <FeaturedProducts />
      <BestSeller/>
      <Testimonials/>
      <Newsletter/>
      <Footer/>
    </div>
  );
};

export default Home;