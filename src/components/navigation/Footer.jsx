import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import PropTypes from 'prop-types';

const Footer = ({ width = '380px', height = '55px' }) => {
  return (
    <footer
      className="bg-[#1d1d1d] text-[#f5f5f5] px-6 py-1 mb-5 rounded-full flex justify-between items-center mx-auto"
      style={{ width, height }}
    >
      <div className="text-sm">
        &copy; {new Date().getFullYear()} Ming Li Janssen
      </div>
      <div className="flex justify-end space-x-4">
        <a
          draggable="false"
          href="https://github.com/MingLi9"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f5f5f5] text-2xl transition-colors duration-300 hover:text-[#6f02c6]"
          aria-label="GitHub"
        >
          <FaGithub />
        </a>
        <a
          draggable="false"
          href="https://www.instagram.com/mingjanssen/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f5f5f5] text-2xl transition-colors duration-300 hover:text-[#6f02c6]"
          aria-label="Instagram"
        >
          <FaInstagram />
        </a>
        <a
          draggable="false"
          href="https://www.linkedin.com/in/ming-janssen-038ab915a/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#f5f5f5] text-2xl transition-colors duration-300 hover:text-[#6f02c6]"
          aria-label="LinkedIn"
        >
          <FaLinkedin />
        </a>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  width: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
  height: PropTypes.oneOfType([
    PropTypes.string,
    PropTypes.number,
  ]),
};

Footer.defaultProps = {
  width: '380px',
  height: '55px',
};

export default Footer;
