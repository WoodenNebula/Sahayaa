import Hero from "./components/Hero";
import Header from "./components/Header";
import SellerStories from "./components/SellerStories";
import TopProducts from "./components/TopProducts";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="container">
      <Header />
      <Hero />
      <SellerStories />
      <TopProducts />
      <Footer />
    </div>
  );
}
