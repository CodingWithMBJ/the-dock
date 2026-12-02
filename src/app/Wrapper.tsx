import AmbientEnvironment from "../features/ambient/AmbientEnvironment";
import SectionTransitionHost from "./SectionTransitionHost";
import "./Wrapper.css";

interface WrapperProps {
  children: React.ReactNode;
}

const Wrapper = ({ children }: WrapperProps) => {
  return (
    <div className="wrapper">
      <AmbientEnvironment />
      <main>
        <SectionTransitionHost>{children}</SectionTransitionHost>
      </main>
    </div>
  );
};

export default Wrapper;
