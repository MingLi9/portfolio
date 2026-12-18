import PropTypes from 'prop-types';

const NavButton = ({ onClick, isSelected, label }) => {
  return (
    <button
      onClick={onClick}
      className={`w-4 h-4 pr-2 rounded-full transition-colors duration-300 ${isSelected ? 'bg-[#6f02c6]' : 'bg-[#1d1d1d] hover:bg-[#6f02c6]'} text-white`}
      aria-label={label}
    >
      <span className="sr-only">{label}</span>
    </button>
  );
};

NavButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  isSelected: PropTypes.bool.isRequired,
  label: PropTypes.string,
};

NavButton.defaultProps = {
  label: 'Go to section',
};

export default NavButton;