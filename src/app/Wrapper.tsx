import AmbientEnvironment from "../features/ambient/AmbientEnvironment";
import Dock from "../features/dock/Dock";
import SectionTransitionHost from "./SectionTransitionHost";
import "./Wrapper.css";
import { useLocation, useNavigate } from "react-router-dom";
import { navigationItems } from "../features/dock/data/navigation";

interface WrapperProps {
  children: React.ReactNode;
}

const Wrapper = ({ children }: WrapperProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentLocation = navigationItems.find(
    (item) => item.path === location.pathname,
  );

  const selected = currentLocation?.id ?? null;
  const handleSectionSelect = (id: string) => {
    const current = navigationItems.find((item) => item.id === id);

    if (!current) {
      return;
    }

    if (selected === id) {
      navigate("/");
    } else {
      navigate(current.path);
    }
  };
  return (
    <div className="wrapper">
      <AmbientEnvironment />
      <main>
        <SectionTransitionHost>{children}</SectionTransitionHost>
      </main>
      <Dock onSectionSelect={handleSectionSelect} activeSection={selected} />
    </div>
  );
};

export default Wrapper;
