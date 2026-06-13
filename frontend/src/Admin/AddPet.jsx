import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddPet() {
  const navigate = useNavigate();

  const [pet, setPet] = useState({
    name: "",
    price: "",
    description: "",
    image: "",
  });

  const handleChange = (e) => {
    setPet({ ...pet, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://127.0.0.1:8000/api/pets/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(pet),
    });

    navigate(`http://127.0.0.1:8000/api/pets/${id}`);
  };

  return (
    <div className="form-container">
      <h2>Add New Pet</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Pet Name"
          value={pet.name}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={pet.price}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={pet.image}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={pet.description}
          onChange={handleChange}
          required
        />

        <button type="submit" className="add-btn">
          Add Pet
        </button>
      </form>
    </div>
  );
}

export default AddPet;
