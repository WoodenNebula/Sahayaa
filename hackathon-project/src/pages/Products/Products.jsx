import Header from "../../components/Header";
import ProductView from "../../components/ProductView";

export default function Products(props) {
  return (
    <>
      <Header handleClick={props.handleClick} />
      <ProductView />
    </>
  );
}
