import PropTypes from 'prop-types';

const GlassInput = ({
  type = 'text',
  placeholder = '',
  value,
  onChange,
  className = '',
  disabled = false,
  name = '',
  label = '',
  required = false
}) => {
  return (
    <div className={className}>
      {label && (
        <label className="block mb-2 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder || label}
        value={value}
        onChange={onChange}
        name={name}
        disabled={disabled}
        required={required}
        className="glass-input w-full"
      />
    </div>
  );
};

GlassInput.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  className: PropTypes.string,
  disabled: PropTypes.bool,
  name: PropTypes.string,
  label: PropTypes.string,
  required: PropTypes.bool,
};

export default GlassInput;
