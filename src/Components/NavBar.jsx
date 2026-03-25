import React from 'react';
// import { useState } from 'react';
import { navLinks } from '../../constants/constant.js';
import { useMediaQuery } from 'react-responsive';
import { FaBars } from 'react-icons/fa';

const Nav = () => {
  // const [isOpen, setIsOpen] = useState();

  const isMobile = useMediaQuery({ maxWidth: 768 });
  return (
    <header>
      <p id="nav-logo">
        <a href="">Film Festival</a>
      </p>
      <nav>
        <ul>
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href="">{link.title}</a>
            </li>
          ))}
        </ul>
      </nav>
      {isMobile ? <FaBars /> : ''}
    </header>
  );
};

export default Nav;
