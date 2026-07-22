import styles from "../styles/ServicesHomepage.module.css";
import contractingIcon from "../assets/icons/Contracting-CM-icon.svg";
import designAndBuildIcon from "../assets/icons/design-and-build-CM-icon.svg";
import specialtyServicesIcon from "../assets/icons/specialty-service-CM-icon.svg";
import constructionIcon from "../assets/icons/construction-CM-icon.svg";
import managementIcon from "../assets/icons/management-CM-icon.svg";
import Header from "./Header";

const ServicesHomepage = () => {
  return (
    <section className={styles["section"]}>
      <Header name="Services" />
      <div className={styles["services-grid"]}>
        <div>
          <img src={contractingIcon} alt="Contracting" />
          <p>Contracting</p>
        </div>
        <div>
          <img src={designAndBuildIcon} alt="Design and Build" />
          <p>Design And Build</p>
        </div>
        <div>
          <img src={specialtyServicesIcon} alt="Specialty Services" />
          <p>Specialty Services</p>
        </div>
        <div>
          <img src={constructionIcon} alt="Healthcare Construction" />
          <p>Healthcare Construction</p>
        </div>
        <div>
          <img src={constructionIcon} alt="Commercial Construction" />
          <p>Commercial Construction</p>
        </div>
        <div>
          <img src={managementIcon} alt="Construction Management" />
          <p>Construction Management</p>
        </div>
      </div>
    </section>
  );
};

export default ServicesHomepage;
