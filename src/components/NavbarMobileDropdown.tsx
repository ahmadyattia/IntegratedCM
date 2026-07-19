import styles from "../styles/NavbarMobileDropdown.module.css";
import downwardArrow from "../assets/icons/stat_minus_1_20dp_F58029_FILL0_wght400_GRAD0_opsz20.svg";
import { useState } from "react";
import mobileMenuIcon from "../assets/icons/menu_20dp_F58029_FILL0_wght400_GRAD0_opsz20.svg";

const NavbarMobileDropdown = ({}) => {
  const [isOpenServicesMenu, setIsOpenServicesMenu] = useState(false);
  const [isOpenProjectsMenu, setIsOpenProjectsMenu] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenMainMenu = () => {
    if (isOpenProjectsMenu) setIsOpenProjectsMenu(false);
    if (isOpenServicesMenu) setIsOpenServicesMenu(false);

    setIsOpen((prev) => !prev);
  };

  return (
    <>
      <img
        id={styles["hamburger-icon"]}
        src={mobileMenuIcon}
        alt="Menu"
        onClick={handleOpenMainMenu}
      />
      <nav
        className={`${styles[`navbar-dropdown`]} ${isOpen ? styles["display"] : ""}`}
      >
        <ol className={styles["navbar-links"]}>
          <li>Home</li>
          <hr />

          <li onClick={() => setIsOpenServicesMenu((prev) => !prev)}>
            <div className={styles["center-icon"]}>
              <span>Services</span>
              <img src={downwardArrow} alt="menu" />
            </div>
          </li>
          <li
            className={`${styles["li-dropdown"]} ${isOpenServicesMenu ? styles["display"] : ""}`}
          >
            <ol className={styles["li-dropdown-links"]}>
              <li>Specialty Services</li>
              <hr />
              <li>Commercial Construction</li>
              <hr />
              <li>Healthcare Construction</li>
              <hr />
              <li>Construction Management</li>
              <hr />
              <li>Design and Build</li>
              <hr />
              <li>Consulting</li>
            </ol>
          </li>
          <hr />

          <li onClick={() => setIsOpenProjectsMenu((prev) => !prev)}>
            <div className={styles["center-icon"]}>
              <span>Projects</span>
              <img src={downwardArrow} alt="menu" />
            </div>
          </li>

          <li
            className={`${styles["li-dropdown"]} ${isOpenProjectsMenu ? styles["display"] : ""}`}
          >
            <ol className={styles["li-dropdown-links"]}>
              <li>Healthcare</li>
              <hr />
              <li>Commercial</li>
            </ol>
          </li>
          <hr />

          <li>About</li>
          <hr />

          <li>Contact</li>
          <hr />

          <li>FAQ</li>
          <hr />
        </ol>
      </nav>
    </>
  );
};

export default NavbarMobileDropdown;
