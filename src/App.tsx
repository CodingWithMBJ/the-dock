import { Navigate, Route, Routes } from "react-router-dom";
import Wrapper from "./app/Wrapper";
import Home from "./features/home/Home";
import About from "./features/about/About";
import Projects from "./features/projects/Projects";
import Blog from "./features/blog/Blog";
import Contact from "./features/contact/Contact";

function App() {
  return (
    <Wrapper>
      <Routes>
        <Route path="/" element={null} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<Navigate to={"/"} replace />} />
      </Routes>
    </Wrapper>
  );
}

export default App;
