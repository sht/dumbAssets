import PropTypes from 'prop-types';

const GlassButton = ({ children, onClick, className = '', variant = 'primary', disabled = false }) => {
  const baseClass = 'glass-button';
  const variantClass = `glass-button-${variant}`;

  return (
    <button
      className={`${baseClass} ${variantClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

GlassButton.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  className: PropTypes.string,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  disabled: PropTypes.bool,
};

export default GlassButton;
