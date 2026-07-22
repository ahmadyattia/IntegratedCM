import styles from "../styles/Header.module.css";

const Header = ({ name }: { name: string }) => {
  return <h1 className={styles["header"]}>{name}</h1>;
};

export default Header;
