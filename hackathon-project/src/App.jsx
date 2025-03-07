import Header from "./components/Header";
import Catogeries from "./components/Categories";
import Offers from "./components/Offers";
import SellerStories from "./components/SellerStories";
import Hero from "./components/Hero";

export default function App() {
  return (
    <div className="container">
      <Hero />
      <Header />
      <Catogeries />
      <Offers />
      <SellerStories />
    </div>
  );
}
