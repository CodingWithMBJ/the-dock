import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../features/home/Home";
import About from "../features/about/About";
import Projects from "../features/projects/Projects";
import Blog from "../features/blog/Blog";
import Contact from "../features/contact/Contact";

interface AppRoutesProps {
  path: string;
}

const AppRoutes = ({ path }: AppRoutesProps) => {
  return (
    <Routes location={path}>
      <Route path="/" element={null} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/projects" element={<Projects />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/contact" element={<Contact />} />

      <Route path="*" element={<Navigate to={"/"} replace />} />
    </Routes>
  );
};

export default AppRoutes;
