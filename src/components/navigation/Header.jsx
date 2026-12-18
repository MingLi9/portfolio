import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import HeaderBubbleComponent from './HeaderBubble';
import useScrollVisibility from '../hooks/useScrollVisibility';
import PropTypes from 'prop-types';

const Header = ({ isLookbookPage }) => {
  const scrollDirection = useScrollVisibility();
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (e.clientY <= 100) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <motion.div
      className={`fixed top-0 z-[998] h-[80px] w-full flex items-center p-5 overflow-hidden transition-colors duration-300 ${isLookbookPage ? 'bg-[#1d1d1d] bg-opacity-30 backdrop-blur-md' : 'bg-transparent'
        }`}
      initial={{ y: 0 }}
      animate={{ y: scrollDirection === 'down' && !isHovered ? '-100%' : '0%' }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute left-1/2 transform -translate-x-1/2">
        <HeaderBubbleComponent />
      </div>
    </motion.div>
  );
};

Header.propTypes = {
  isLookbookPage: PropTypes.bool,
};

Header.defaultProps = {
  isLookbookPage: false,
};

export default Header;
