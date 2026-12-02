interface SectionTransitionHostProps {
  children: React.ReactNode;
}
const SectionTransitionHost = ({ children }: SectionTransitionHostProps) => {
  return <div className="section-transition-host">{children}</div>;
};

export default SectionTransitionHost;
