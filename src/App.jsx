import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./Components/NavBar";

const Home = () => (
  <div className="p-10 text-center text-2xl">Home Page</div>
);
const Contact = () => (
  <div className="p-10 text-center text-2xl">Contact Page</div>
);
const About = () => (
  <div className="p-10 text-center text-2xl"> About Page</div>
);
const SignUp = () => (
  <div className="p-10 text-center text-2xl">Sign Up Page</div>
);

function App() {
  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </Router>
  );
}

export default App;
