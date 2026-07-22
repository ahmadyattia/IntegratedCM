import navbarLogo from "../assets/logos/IntegratedConstructionManagement_FinalLogo_Horizontal_CMYK.jpg";
import styles from "../styles/Navbar.module.css";
import NavbarMobileDropdown from "../components/NavbarMobileDropdown";
import { useEffect, useState } from "react";
import useMediaQuery from "../hooks/useMediaQuery";
import downwardArrow from "../assets/icons/stat_minus_1_20dp_F58029_FILL0_wght400_GRAD0_opsz20.svg";

const Navbar = () => {
  const isMobile = useMediaQuery("(max-width: 750px)");
  const [isOpenServicesMenu, setIsOpenServicesMenu] = useState(false);

  const [isOpenProjectsMenu, setIsOpenProjectsMenu] = useState(false);

  useEffect(() => {}, [isOpenProjectsMenu, isOpenServicesMenu]);

  const handleOpenServicesMenu = () => {
    // close projects menu if it's open
    if (isOpenProjectsMenu) {
      setIsOpenProjectsMenu(false);
    }

    setIsOpenServicesMenu((prev) => !prev);
  };

  const handleOpenProjectsMenu = () => {
    // close services menu if it's open
    if (isOpenServicesMenu) {
      setIsOpenServicesMenu(false);
    }

    setIsOpenProjectsMenu((prev) => !prev);
  };

  return (
    <nav id={styles["navbar"]}>
      <img id={styles["navbar-logo"]} alt="IntegratedCM" src={navbarLogo} />

      {isMobile && <NavbarMobileDropdown />}

      {!isMobile && (
        <ol id={styles["navbar-links"]}>
          <li>Home</li>
          <li
            className={styles["dropdown-tab"]}
            onClick={handleOpenServicesMenu}
          >
            <div className={styles["center-icon"]}>
              <span>Services</span>
              <img src={downwardArrow} alt="menu" />
            </div>
            <ol
              className={`${styles["li-dropdown-links"]} ${isOpenServicesMenu ? styles["display"] : ""}`}
            >
              <div className={styles["dropdown-tab"]}>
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
              </div>
            </ol>
          </li>
          <li onClick={handleOpenProjectsMenu}>
            <div className={styles["center-icon"]}>
              <span>Projects</span>
              <img src={downwardArrow} alt="menu" />
            </div>
            <ol
              className={`${styles["li-dropdown-links"]} ${isOpenProjectsMenu ? styles["display"] : ""}`}
            >
              <div className={styles["dropdown-tab"]}>
                <li>Healthcare</li>
                <hr />
                <li>Commercial</li>
              </div>
            </ol>
          </li>
          <li>About</li>
          <li>Contact</li>
          <li>FAQ</li>
        </ol>
      )}
    </nav>
  );
};

export default Navbar;
