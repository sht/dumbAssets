import PropTypes from 'prop-types';

const FlatButton = ({ children, onClick, className = '', variant = 'default' }) => {
  const baseClasses = "px-4 py-2 rounded-lg transition-all duration-200 font-medium shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    default: "bg-gray-100 text-gray-800 border border-gray-300 hover:bg-gray-200 focus:ring-gray-300",
    primary: "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 border border-blue-500 focus:ring-blue-300",
    danger: "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-600 hover:to-red-700 border border-red-500 focus:ring-red-300",
    success: "bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 border border-green-500 focus:ring-green-300",
    secondary: "bg-gradient-to-r from-gray-600 to-gray-700 text-white hover:from-gray-700 hover:to-gray-800 border border-gray-600 focus:ring-gray-400",
    accent: "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-600 hover:to-pink-600 border border-purple-500 focus:ring-purple-300"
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
  variant: PropTypes.oneOf(['default', 'primary', 'danger', 'success', 'secondary', 'accent'])
};

export default FlatButton;