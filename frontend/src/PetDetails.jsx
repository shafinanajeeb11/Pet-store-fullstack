import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function PetDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pet, setPet] = useState(null);

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/pets/${id}/`)
      .then(res => res.json())
      .then(data => setPet(data));
  }, [id]);

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Are you sure?");
    if (!confirmDelete) return;

    await fetch(`http://127.0.0.1:8000/api/pets/${id}/`, {
      method: "DELETE",
    });

    navigate("/pets"); // go back to list
  };

  if (!pet) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{pet.name}</h2>

      <img
        src={`http://127.0.0.1:8000${pet.image}`}
        alt={pet.name}
        style={{ width: "300px", borderRadius: "10px" }}
      />

      <p><b>Price:</b> ₹{pet.price}</p>
      <p>{pet.description}</p>
      <button className="cart-btn"
                onClick={() => addToCart(pet)}>
                Add to Cart
                </button>

      </div>
  );
}

export default PetDetails;
