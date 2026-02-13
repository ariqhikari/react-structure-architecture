// Reusable Card component
export const Card = ({ children, className = "", onClick, hover = false }) => {
  const hoverClass = hover
    ? "hover:shadow-lg hover:-translate-y-1 cursor-pointer"
    : "";

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg shadow-md overflow-hidden transition-all duration-200 ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
};
