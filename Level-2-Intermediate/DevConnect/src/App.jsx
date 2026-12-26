
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DeveloperProvider } from "./context/DeveloperContext";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <DeveloperProvider>
      <BrowserRouter>
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        <Footer />

      </BrowserRouter>
    </DeveloperProvider>
  );
}

export default App;
