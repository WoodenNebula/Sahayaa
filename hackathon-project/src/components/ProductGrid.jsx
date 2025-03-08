import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <div className="product-grid">
      {products
        .sort((a, b) => a.id - b.id)
        .map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
    </div>
  );
}
