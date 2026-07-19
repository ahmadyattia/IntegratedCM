import styles from "../styles/CTABtn.module.css";

const CTABtn = ({ name }: { name: string }) => {
  return <button className={styles["cta-btn"]}>{name}</button>;
};

export default CTABtn;
