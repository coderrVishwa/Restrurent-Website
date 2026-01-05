import React, { useState } from 'react';
import { data } from '../restApi.json';
import { Link } from 'react-scroll';
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  const [show, setShow] = useState(false);

  return (
    <>
      <nav>
        <div className="logo">FooDie</div>

        {/* NAV LINKS */}
        <div className={show ? "navLinks showmenu" : "navLinks"}>
          <div className="links">
            {data[0].navbarLinks.map((element) => {
              return (
                <Link
                  to={element.link}
                  key={element.id}
                  spy={true}
                  smooth={true}
                  duration={500}
                  offset={-70}
                >
                  {element.title}
                </Link>
              );
            })}
          </div>

          <button className="menuBtn">OUR MENU</button>
        </div>

        {/* HAMBURGER MENU */}
        <div className="humburger" onClick={() => setShow(!show)}>
          <GiHamburgerMenu size={25} />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
