import ProductCard from "./ProductCard";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Dog Food",
    price: 899,
    image: "/images/pet1.jpg",
  },
  {
    id: 2,
    name: "Cat Toy",
    price: 299,
    image: "/images/pet2.jpg",
  },
  {
    id: 3,
    name: "Bird Cage",
    price: 1999,
    image: "/images/pet3.jpeg",
  },
  {
    id: 4,
    name: "Pet Shampoo",
    price: 399,
    image: "/images/pet4.jpg",
  },
];

function Products() {
  return (
    <section className="products">
      <h2>Our Products</h2>

      <div className="product-grid">
        {products.map((item) => (
          <ProductCard
            key={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </section>
  );
}

export default Products;