import PropTypes from 'prop-types';

const GlassButton = ({ children, onClick, className = '', variant = 'default' }) => {
  const baseClasses = "px-4 py-2 rounded-lg transition-all border border-white border-opacity-30 backdrop-blur-sm";
  
  const variants = {
    default: "bg-white bg-opacity-20 text-white hover:bg-opacity-30",
    primary: "bg-blue-500 bg-opacity-30 text-white hover:bg-opacity-40",
    danger: "bg-red-500 bg-opacity-30 text-white hover:bg-opacity-40",
    success: "bg-green-500 bg-opacity-30 text-white hover:bg-opacity-40"
  };
  
  const variantClass = variants[variant] || variants.default;
  
  return (
    <button 
      className={`${baseClasses} ${variantClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

GlassButton.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'primary', 'danger', 'success'])
};

export default GlassButton;