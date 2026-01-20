import PropTypes from 'prop-types';

const GlassInput = ({ label, placeholder, type = 'text', value, onChange, className = '' }) => {
  return (
    <div className="mb-4">
      {label && <label className="block text-white mb-2">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full p-3 rounded-lg bg-white bg-opacity-20 text-white placeholder-gray-300 border border-white border-opacity-30 focus:outline-none focus:ring-2 focus:ring-blue-300 ${className}`}
      />
    </div>
  );
};

GlassInput.propTypes = {
  label: PropTypes.string,
  placeholder: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  className: PropTypes.string
};

export default GlassInput;