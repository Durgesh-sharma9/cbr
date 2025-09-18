import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Home from "./Home";
import Problem from "./Problem";
import Solution from "./Solution";
import About from "./About";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
       <main className="flex-grow pt-15">
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/problem" element={<Problem />} />
    <Route path="/solution" element={<Solution />} />
    <Route path="/about" element={<About />} />
  </Routes>
</main>

        {/* <Footer /> */}
      </div>
    </Router>
  );
}
