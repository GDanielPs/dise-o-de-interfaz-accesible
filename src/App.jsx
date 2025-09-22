import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Lugares from "./pages/Lugares";
import Festividades from "./pages/Festividades";
import Contacto from "./pages/Contacto";

function App() {
  const location = useLocation();
  const mainRef = useRef(null);

  // Cuando cambia la ruta, mover el foco al contenido principal
  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.focus();
    }
  }, [location]);

  return (
    <div>
      <Navbar />
      <main
        ref={mainRef}
        tabIndex="-1"
        className="p-6"
        aria-live="polite"
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/lugares" element={<Lugares />} />
          <Route path="/festividades" element={<Festividades />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
