import { useRef } from "react";
import useAmbientLight from "./useAmbientLight";
import "./AmbientEnvironment.css";

const AmbientEnvironment = () => {
  const lightRef = useRef<HTMLDivElement>(null);
  useAmbientLight(lightRef);

  return <div ref={lightRef} className="ambient-environment" aria-hidden="true" />;
};

export default AmbientEnvironment;
