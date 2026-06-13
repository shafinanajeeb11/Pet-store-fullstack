import { useEffect, useState } from "react";
import { useCart } from "./CartContext";
import { Link } from "react-router-dom";
import "./Pets.css";
import Carousel from "./Carousel";

function Pets() {
  const [pets, setPets] = useState([]);
  const { addToCart } = useCart();

  // Fetch pets list
  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/pets/")
      .then((response) => response.json())
      .then((data) => setPets(data))
      .catch((error) => console.error("Error fetching pets:", error));
  }, []);

  return (
    <>
      {/* Carousel only for home page */}
      <Carousel />

      <div className="pets-page">
        {/* spacing so it won't hide under navbar */}
        <h2 className="pets-title">Available Pets</h2>

        <div className="pets-container">
          {pets.length === 0 ? (
            <p>No pets available</p>
          ) : (
            pets.map((pet) => (
              <div className="pet-card" key={pet.id}>
                {/* Image */}
                {pet.image && (
                  <img
                    src={`http://127.0.0.1:8000${pet.image}`}
                    alt={pet.name}
                    className="pet-image"
                  />
                )}

                {/* Name & Price */}
                <h3 className="pet-name">{pet.name}</h3>
                <p className="price">₹{pet.price}</p>

                {/* Buttons */}
                <div className="btn-group">
                  <Link to={`/pets/${pet.id}`}>
                    <button className="view-btn">View Details</button>
                  </Link>

                  <button
                    className="cart-btn"
                    onClick={() => addToCart(pet)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}

export default Pets;
