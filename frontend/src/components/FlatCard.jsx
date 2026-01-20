import PropTypes from 'prop-types';

const FlatCard = ({ children, className = '', darkMode = false }) => {
  return (
    <div className={darkMode ? `rounded-lg border bg-gray-800 border-gray-700 text-gray-100 ${className}` : `rounded-lg border bg-white border-gray-200 text-gray-800 ${className}`}>
      {children}
    </div>
  );
};

FlatCard.propTypes = {
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  darkMode: PropTypes.bool
};

export default FlatCard;