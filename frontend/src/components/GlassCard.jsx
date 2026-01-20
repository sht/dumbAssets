import PropTypes from 'prop-types';

const GlassCard = ({ children, className = '', darkMode = false }) => {
  return (
    <div className={`${darkMode ? 'glass-dark' : 'glass'} ${className}`}>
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