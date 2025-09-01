import Home from "./Pages/Home";
import { Routes, Route} from "react-router-dom";
import About from "./Conponent/About";
import Form from "./Conponent/Form";
import ContactPage from "./Conponent/ContactPage";
import Project from "./Pages/Project";
import Services from "./Pages/Services";

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/form" element={<Form />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/project" element={<Project />} />
        <Route path="/services" element={<Services />} />
      </Routes>
    </div>
  );
}

export default App;