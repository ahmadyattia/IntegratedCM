import styles from "../styles/WeCareAboutYourProject.module.css";
import checkIcon from "../assets/icons/check_20dp_F58029_FILL0_wght400_GRAD0_opsz20.svg";
import Header from "./Header";

const WeCareAboutYourProject = () => {
  return (
    <section className={styles["section"]}>
      <div>
        <Header name="We Care About Your Project" />
        <div className={styles["grid"]}>
          <div>
            <img src={checkIcon} alt="check" />
            <p>Specializing in meeting OSHPD requirements</p>
          </div>
          <div>
            <img src={checkIcon} alt="check" />
            <p>Expediting and managing the construction process</p>
          </div>
          <div>
            <img src={checkIcon} alt="check" />
            <p>Saving you money and time</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WeCareAboutYourProject;
