import PropTypes from 'prop-types';

const FlatButton = ({ children, onClick, className = '', variant = 'default' }) => {
  const baseClasses = "px-4 py-2 rounded-md transition-colors font-medium";

  const variants = {
    default: "bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200",
    primary: "bg-blue-600 text-white hover:bg-blue-700 border border-blue-600",
    danger: "bg-red-600 text-white hover:bg-red-700 border border-red-600",
    success: "bg-green-600 text-white hover:bg-green-700 border border-green-600"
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

FlatButton.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'primary', 'danger', 'success'])
};

export default FlatButton;