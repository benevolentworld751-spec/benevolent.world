
import AboutPage from "../Page/AboutPage";
//import NewsLetter from "../components/NewsLetter"
import Footer from "../components/Footer";
import BlogPage from "../Page/BlogPage";
import Hero from "../components/Hero";
// import PackagesPage from "../Page/PackagePage";
import International_pack from "./InternationalPack";
import TrendingPackages from "../components/TrendingPackages";
import DomesticPack from "./DomesticsPack";

const Home = () => {
  return (
    <>
     <Hero />
     <TrendingPackages/>
     <DomesticPack limit={6}/> 
     {/* <PackagesPage /> */}
     <International_pack />
     <BlogPage />
     <AboutPage />
     {/* <NewsLetter /> */}
     <Footer />
    </>
 
  );
};

export default Home;
