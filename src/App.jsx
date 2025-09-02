import { BsCart4 } from "react-icons/bs";
import { Link, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";

function App() {
  return (
    <div>
      <div className="navbar">
        <Link to={"/contact"}>Contact</Link>
        <Link to={"/about"}>About</Link>
        <Link to={"/"}>Home</Link>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<h1>About page</h1>} />
        <Route path="/contact" element={<h1>Contact page</h1>} />
      </Routes>
    </div>
  )
}

export default App