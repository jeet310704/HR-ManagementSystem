const PageCard = ({ children, className = "" }) => (
  <div className={`rounded-2xl border border-white/10 bg-slate-950/60 backdrop-blur-sm overflow-hidden ${className}`}>
    {children}
  </div>
);

export default PageCard;
