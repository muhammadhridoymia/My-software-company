import Home from "./Pages/Home";
import { Routes, Route} from "react-router-dom";
import About from "./Conponent/About";
import Form from "./Conponent/Form";
import ContactPage from "./Conponent/ContactPage";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/form" element={<Form />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </div>
  );
}

export default App;