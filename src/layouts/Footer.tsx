import styles from "../styles/Footer.module.css";
import footerLogo from "../assets/logos/IntegratedConstructionManagement_FinalLogo_Horizontal_RGB_White_OrangeLogomark 1.svg";
import phoneIcon from "../assets/icons/phone-CM-icon.svg";
import addressIcon from "../assets/icons/address-CM-icon.svg";
import emailIcon from "../assets/icons/email-CM-icon.svg";

const Footer = () => {
  return (
    <footer className={styles["section"]}>
      <div className={styles["wrapper"]}>
        <img className={styles["logo"]} src={footerLogo} />
        <div className={styles["address-wrapper"]}>
          <img src={addressIcon} alt="address" />
          <p>
            ADDRESS: <br />
            3525 Lomita Blvd #200 <br /> Torrance, CA 90505
          </p>
        </div>
        <div className={styles["phone-and-address"]}>
          <div className={styles["phone-wrapper"]}>
            <img src={phoneIcon} alt="phone" />
            <p>(562) 225-2370</p>
          </div>
          <div className={styles["email-wrapper"]}>
            <img src={emailIcon} alt="email" />
            <p>jose@integratedcm.com</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
