
import AboutPage from "../Page/AboutPage";
// import NewsLetter from "../components/NewsLetter"
import Footer from "../components/Footer";
import BlogPage from "../Page/BlogPage";
import Hero from "../components/Hero";
import PackagesPage from "../Page/PackagePage";
import InternationalPack from "./InternationalPack";
import TrendingPackages from "../components/TrendingPackage";

const Home = () => {
  return (
    <>
     <Hero />
     <TrendingPackages/>
     <PackagesPage />
     <InternationalPack />
     <BlogPage />
     <AboutPage />
     {/* <NewsLetter /> */}
     <Footer />
    </>
 
  );
};

export default Home;
