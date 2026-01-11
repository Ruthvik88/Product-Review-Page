import React from "react";
import Navbar from "./components/Navbar";       // New
import MaskaSlider from "./components/MaskaSlider";
import ReviewGrid from "./components/ReviewGrid";
import Footer from "./components/Footer";       // New

function App() {
  return (
    <>
      <Navbar />        {/* Floats on top */}
      <MaskaSlider />
      <ReviewGrid />
      <Footer />        {/* Anchors the bottom */}
    </>
  );
}

export default App;