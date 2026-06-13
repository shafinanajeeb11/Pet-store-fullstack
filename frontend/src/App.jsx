import { Routes, Route } from "react-router-dom";
import Pets from "./Pets";
import PetDetails from "./PetDetails";
import EditPet from "./EditPet";
import Navbar from "./Navbar";
import About from "./About";
import Contact from "./Contact";
import AddPet from "./admin/AddPet";

function App() {
  return (
    <>
     <Navbar/>
      <Routes>
        <Route path="/" element={<Pets />} />
        <Route path="/about" element= {<About/>}/> 
        <Route path= "/contact" element= {<Contact/>}/>
        <Route path="/pets" element={<Pets />} />
        <Route path="/pets/:id" element={<PetDetails />} />
        <Route path="/pets/edit/:id" element={<EditPet />} />
        <Route path="/admin/add-pet" element={<AddPet />} />
      </Routes>
    </>
  );
}

export default App;
