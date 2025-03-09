import Hero from "./components/Hero";
import Header from "./components/Header";
import SellerStories from "./components/SellerStories";
import TopProducts from "./components/TopProducts";
import Footer from "./components/Footer";
import Products from "./pages/Products/Products";
import About from "./components/About";
import Contact from "./components/Contact";
import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("landing");

  function changePage(newPage) {
    console.log(newPage);
    setPage(newPage);
  }

  return (
    <>
      {page === "landing" && (
        <div className="container">
          <div className="landing-section">
            <Header currentPage={page} handleClick={changePage} />
            <Hero handleClick={changePage} />
          </div>
          <SellerStories />
          <TopProducts />
          <Footer />
        </div>
      )}

      {page === "products" && <Products handleClick={changePage} />}
      {page === "about" && <About handleClick={changePage} />}
      {page === "contact" && <Contact handleClick={changePage} />}
    </>
  );
}
