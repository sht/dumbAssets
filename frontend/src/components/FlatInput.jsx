import PropTypes from 'prop-types';

const GlassInput = ({ label, placeholder, type = 'text', value, onChange, className = '' }) => {
  return (
    <div className="mb-4">
      {label && <label className="block mb-2">{label}</label>}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className={`w-full p-3 rounded-lg bg-white/50 text-gray-800 border border-white/30 focus:outline-none focus:ring-2 focus:ring-blue-500 backdrop-blur-sm ${className}`}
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