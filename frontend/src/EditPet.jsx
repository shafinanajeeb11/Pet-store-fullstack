import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./EditPet.css"; // optional but recommended

function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState({
    name: "",
    price: "",
    description: "",
  });

  // 🔹 Fetch existing pet data
  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/pets/${id}/`)
      .then((res) => setPet(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setPet({ ...pet, [e.target.name]: e.target.value });
  };

  // 🔹 Update pet
  const handleSubmit = (e) => {
    e.preventDefault();

    axios
      .put(`http://127.0.0.1:8000/api/pets/${id}/`, pet)
      .then(() => {
        alert("Pet updated successfully");
        navigate("/pets");
      })
      .catch((err) => {
        console.error(err);
        alert("Update failed");
      });
  };

  return (
    <div className="edit-pet-container">
      <h2>Edit Pet</h2>

      <form className="edit-pet-form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input
          type="text"
          name="name"
          value={pet.name}
          onChange={handleChange}
          required
        />

        <label>Price</label>
        <input
          type="number"
          name="price"
          value={pet.price}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={pet.description}
          onChange={handleChange}
          rows="4"
          required
        />

        <button type="submit" className="update-btn">
          Update
        </button>
      </form>
    </div>
  );
}

export default EditPet;
