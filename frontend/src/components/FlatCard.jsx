import PropTypes from 'prop-types';

const GlassCard = ({ children, className = '', darkMode = false }) => {
  const baseClasses = "rounded-2xl border backdrop-blur-md";
  const themeClasses = darkMode
    ? "bg-white/10 border-white/20 text-white shadow-lg"
    : "bg-white/20 border-white/30 text-gray-800 shadow-xl";

  return (
    <div className={`${baseClasses} ${themeClasses} ${className}`}>
      {children}
    </div>
  );
};

GlassCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  darkMode: PropTypes.bool
};

export default GlassCard;